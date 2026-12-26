'use client'

import { OrbitControls } from '@react-three/drei'
import { Canvas, useFrame, useLoader } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { DESTINATIONS, HUB } from '@/lib/destinations'

const SURFACE_RADIUS = 1.004
const ACCENT = '#258bff'
const HIGHLIGHT = '#ff7a00'
const INITIAL_LNG = 78
const INITIAL_ROTATION_Y = -THREE.MathUtils.degToRad(90 + INITIAL_LNG)

function latLngToVector3(lat: number, lng: number, radius = 1) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lng + 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function buildRouteCurve(destination: { lat: number; lng: number }) {
  const start = latLngToVector3(HUB.lat, HUB.lng, SURFACE_RADIUS).normalize()
  const end = latLngToVector3(destination.lat, destination.lng, SURFACE_RADIUS).normalize()
  const arcAngle = start.angleTo(end)
  const peak = 0.1 + (arcAngle / Math.PI) * 0.24
  const rotation = new THREE.Quaternion().setFromUnitVectors(start, end)
  const identity = new THREE.Quaternion()
  const points: THREE.Vector3[] = []
  const steps = 48

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps
    const orientation = new THREE.Quaternion().slerpQuaternions(identity, rotation, t)
    const direction = start.clone().applyQuaternion(orientation)
    const radius = SURFACE_RADIUS + Math.sin(Math.PI * t) * peak
    points.push(direction.multiplyScalar(radius))
  }

  return new THREE.CatmullRomCurve3(points)
}

type Route = { slug: string; curve: THREE.CatmullRomCurve3 }

const ROUTES: Route[] = DESTINATIONS.filter((destination) => destination.slug !== 'india').map(
  (destination) => ({
    slug: destination.slug,
    curve: buildRouteCurve(destination.coordinates),
  }),
)

const DEFAULT_ROUTE = ROUTES.find((route) => route.slug === 'japan') ?? ROUTES[0]

function TextureTrio({ onReady }: { onReady?: () => void }) {
  const fired = useRef(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true
    onReady?.()
  }, [onReady])

  return null
}

function Earth() {
  const [dayMap, bumpMap, nightMap] = useLoader(THREE.TextureLoader, [
    '/textures/earth-blue-marble.jpg',
    '/textures/earth-topology.png',
    '/textures/earth-night.jpg',
  ]) as [THREE.Texture, THREE.Texture, THREE.Texture]

  useMemo(() => {
    dayMap.colorSpace = THREE.SRGBColorSpace
    nightMap.colorSpace = THREE.SRGBColorSpace
    dayMap.anisotropy = 8
    bumpMap.anisotropy = 4
  }, [dayMap, bumpMap, nightMap])

  return (
    <mesh>
      <sphereGeometry args={[1, 96, 96]} />
      <meshStandardMaterial
        map={dayMap}
        bumpMap={bumpMap}
        bumpScale={0.014}
        roughness={0.86}
        metalness={0.04}
        emissiveMap={nightMap}
        emissive="#ffb266"
        emissiveIntensity={0.42}
      />
    </mesh>
  )
}

function Atmosphere() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            gl_FragColor = vec4(0.145, 0.545, 1.0, 1.0) * intensity;
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    [],
  )

  return (
    <mesh scale={1.17}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Starfield() {
  const pointsRef = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const count = 900
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 4.6 + Math.random() * 14
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      values[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      values[index * 3 + 1] = radius * Math.cos(phi)
      values[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return values
  }, [])

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.006
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        color="#cfe0ff"
        transparent
        opacity={0.82}
        depthWrite={false}
      />
    </points>
  )
}

function Marker({
  lat,
  lng,
  active,
  phase,
}: {
  lat: number
  lng: number
  active: boolean
  phase: number
}) {
  const ringRef = useRef<THREE.Mesh>(null)
  const ringMaterialRef = useRef<THREE.MeshBasicMaterial>(null)
  const dotRef = useRef<THREE.Mesh>(null)

  const position = useMemo(() => latLngToVector3(lat, lng, SURFACE_RADIUS), [lat, lng])
  const quaternion = useMemo(
    () =>
      new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, 1),
        position.clone().normalize(),
      ),
    [position],
  )

  useFrame(({ clock }, delta) => {
    const t = (clock.elapsedTime * 0.42 + phase) % 1
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + t * (active ? 3.6 : 2.3))
    }
    if (ringMaterialRef.current) {
      ringMaterialRef.current.opacity = (1 - t) * (active ? 0.95 : 0.65)
    }
    if (dotRef.current) {
      const target = active ? 1.9 : 1
      const next = THREE.MathUtils.lerp(dotRef.current.scale.x, target, Math.min(1, delta * 6))
      dotRef.current.scale.setScalar(next)
    }
  })

  return (
    <group position={position} quaternion={quaternion}>
      <mesh ref={dotRef}>
        <sphereGeometry args={[0.011, 16, 16]} />
        <meshBasicMaterial color={active ? '#ffe1c2' : HIGHLIGHT} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.036]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.0016, 0.0016, 0.07, 6]} />
        <meshBasicMaterial
          color={active ? HIGHLIGHT : ACCENT}
          transparent
          opacity={active ? 0.95 : 0.5}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 0, 0.003]}>
        <ringGeometry args={[0.019, 0.025, 40]} />
        <meshBasicMaterial
          ref={ringMaterialRef}
          color={HIGHLIGHT}
          transparent
          opacity={0.65}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {active && (
        <mesh position={[0, 0, 0.004]}>
          <ringGeometry args={[0.037, 0.043, 48]} />
          <meshBasicMaterial
            color={HIGHLIGHT}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  )
}

function RoutePulse({
  curve,
  offset,
  active,
}: {
  curve: THREE.CatmullRomCurve3
  offset: number
  active: boolean
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const temp = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.075 + offset) % 1
    curve.getPointAt(t, temp)
    if (meshRef.current) {
      meshRef.current.position.copy(temp)
      const target = active ? 1.9 : 1
      const next = THREE.MathUtils.lerp(meshRef.current.scale.x, target, 0.1)
      meshRef.current.scale.setScalar(next)
    }
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.0065, 10, 10]} />
      <meshBasicMaterial
        color={active ? '#ffd2a6' : '#9dcdff'}
        transparent
        opacity={0.95}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  )
}

function Routes({ activeSlug }: { activeSlug: string | null }) {
  const geometryList = useMemo(
    () =>
      ROUTES.map((route) => ({
        slug: route.slug,
        curve: route.curve,
        geometry: new THREE.TubeGeometry(route.curve, 140, 0.004, 6, false),
      })),
    [],
  )
  const meshRefs = useRef<(THREE.Mesh | null)[]>([])
  const accentColor = useMemo(() => new THREE.Color(ACCENT), [])
  const highlightColor = useMemo(() => new THREE.Color(HIGHLIGHT), [])
  const baseColor = useMemo(() => new THREE.Color(ACCENT), [])

  useFrame(({ clock }) => {
    const elapsed = clock.elapsedTime
    geometryList.forEach((entry, index) => {
      const mesh = meshRefs.current[index]
      if (!mesh) return
      const progress = THREE.MathUtils.clamp((elapsed - 0.2 - index * 0.16) / 2.2, 0, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const indexCount = entry.geometry.index?.count ?? 0
      entry.geometry.setDrawRange(0, Math.floor(indexCount * eased))

      const material = mesh.material as THREE.MeshBasicMaterial
      const active = entry.slug === activeSlug
      material.color.lerp(active ? highlightColor : baseColor, 0.08)
      material.opacity = THREE.MathUtils.lerp(material.opacity, active ? 0.95 : 0.48, 0.08)
    })
  })

  return (
    <group>
      {geometryList.map((entry, index) => (
        <mesh
          key={entry.slug}
          ref={(node) => {
            meshRefs.current[index] = node
          }}
          geometry={entry.geometry}
        >
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={0.48}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
      {geometryList.map((entry, index) => (
        <RoutePulse
          key={`pulse-${entry.slug}`}
          curve={entry.curve}
          offset={index * 0.13}
          active={entry.slug === activeSlug}
        />
      ))}
    </group>
  )
}

function createPlaneGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(0, 1.25)
  shape.lineTo(0.14, 0.55)
  shape.lineTo(0.2, 0.12)
  shape.lineTo(1.0, -0.32)
  shape.lineTo(1.0, -0.5)
  shape.lineTo(0.2, -0.3)
  shape.lineTo(0.16, -0.78)
  shape.lineTo(0.48, -1.02)
  shape.lineTo(0.46, -1.16)
  shape.lineTo(0, -1.02)
  shape.lineTo(-0.46, -1.16)
  shape.lineTo(-0.48, -1.02)
  shape.lineTo(-0.16, -0.78)
  shape.lineTo(-0.2, -0.3)
  shape.lineTo(-1.0, -0.5)
  shape.lineTo(-1.0, -0.32)
  shape.lineTo(-0.2, 0.12)
  shape.lineTo(-0.14, 0.55)
  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.12, bevelEnabled: false })
  geometry.translate(0, 0, -0.06)
  geometry.scale(0.038, 0.038, 0.038)
  geometry.computeVertexNormals()
  return geometry
}

function createGlowTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    )
    gradient.addColorStop(0, 'rgba(255,255,255,0.95)')
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.35)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

function Flight({ activeSlug }: { activeSlug: string | null }) {
  const groupRef = useRef<THREE.Group>(null)
  const progress = useRef(0)
  const routeRef = useRef<Route>(DEFAULT_ROUTE)

  const geometry = useMemo(createPlaneGeometry, [])
  const glowTexture = useMemo(createGlowTexture, [])
  const forward = useMemo(() => new THREE.Vector3(), [])
  const up = useMemo(() => new THREE.Vector3(), [])
  const right = useMemo(() => new THREE.Vector3(), [])
  const basis = useMemo(() => new THREE.Matrix4(), [])

  useEffect(() => {
    if (!activeSlug || activeSlug === 'india') return
    const route = ROUTES.find((candidate) => candidate.slug === activeSlug)
    if (route) {
      routeRef.current = route
      progress.current = 0
    }
  }, [activeSlug])

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return

    progress.current += delta * 0.105
    if (progress.current > 1.08) progress.current = 0

    const t = Math.min(progress.current, 1)
    const position = routeRef.current.curve.getPointAt(t)
    const tangent = routeRef.current.curve.getTangentAt(t).normalize()

    forward.copy(tangent)
    up.copy(position).normalize()
    right.crossVectors(forward, up).normalize()
    up.crossVectors(right, forward).normalize()
    basis.makeBasis(right, forward, up)

    group.position.copy(position)
    group.quaternion.setFromRotationMatrix(basis)
    group.scale.setScalar(progress.current > 1 ? 0 : 1)
  })

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshBasicMaterial color="#eef5ff" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      <sprite scale={[0.17, 0.17, 1]} position={[0, 0.01, 0]}>
        <spriteMaterial
          map={glowTexture}
          color="#ffb066"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
    </group>
  )
}

function Scene({
  activeSlug,
  onReady,
}: {
  activeSlug: string | null
  onReady?: () => void
}) {
  return (
    <>
      <TextureTrio onReady={onReady} />
      <ambientLight intensity={0.95} color="#9cc4ff" />
      <directionalLight position={[3.4, 1.6, 3.6]} intensity={3.4} color="#fff6e8" />
      <pointLight position={[-3.2, -1, -2.6]} intensity={2.4} color="#258bff" />

      <Starfield />

      <group rotation={[0, INITIAL_ROTATION_Y, 0]}>
        <Earth />
        <Atmosphere />
        <Routes activeSlug={activeSlug} />
        {DESTINATIONS.map((destination, index) => (
          <Marker
            key={destination.slug}
            lat={destination.coordinates.lat}
            lng={destination.coordinates.lng}
            active={activeSlug === destination.slug}
            phase={index * 0.37}
          />
        ))}
        <Flight activeSlug={activeSlug} />
      </group>

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.42}
        autoRotate
        autoRotateSpeed={0.36}
        minPolarAngle={Math.PI / 2 - 0.52}
        maxPolarAngle={Math.PI / 2 + 0.52}
      />
    </>
  )
}

export default function GlobeCanvas({
  activeSlug,
  onReady,
  onFail,
}: {
  activeSlug: string | null
  onReady?: () => void
  onFail?: () => void
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 35, position: [0, 0.05, 4.35], near: 0.1, far: 120 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault()
            onFail?.()
          },
          false,
        )
      }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <Scene activeSlug={activeSlug} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
