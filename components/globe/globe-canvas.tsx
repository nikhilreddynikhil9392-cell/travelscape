'use client'

import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import type { MotionValue } from 'framer-motion'
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  type RefObject,
} from 'react'
import * as THREE from 'three'
import { GLOBE_DESTINATIONS, GLOBE_ROUTES, getGlobeDestination } from '@/lib/globe-destinations'

export type GlobeQuality = 'high' | 'medium'
export type GlobeMarkerProjection = { x: number; y: number; visibility: number }
export type GlobeProjectionMap = Record<string, GlobeMarkerProjection>

const SURFACE_RADIUS = 1.004
const CLOUD_RADIUS = 1.018
const BASE_DISTANCE = 4.35
const EARTH_SPIN = 0.11
const CLOUD_NEAR_SPIN = 0.175
const CLOUD_FAR_SPIN = 0.12
const ROUTE_CYCLE = 6.5
const TILT = THREE.MathUtils.degToRad(-15)
const INITIAL_LNG = 78
const INITIAL_SPIN = -THREE.MathUtils.degToRad(90 + INITIAL_LNG)
const CAMERA_BASE_POLAR = Math.PI / 2 - 0.014
const CAMERA_FOCUS_POLAR_MIN = 0.7
const CAMERA_FOCUS_POLAR_MAX = 2.42

const ACCENT = '#258bff'
const HIGHLIGHT = '#ff8a2b'
const SUN_POSITION = new THREE.Vector3(2.1, 1.25, 6.2).normalize()

type GlobeRouteEntry = {
  id: string
  from: string
  to: string
  destinations: string[]
  curve: THREE.CatmullRomCurve3
}

function latLngToVector3(lat: number, lng: number, radius = 1) {
  const phi = THREE.MathUtils.degToRad(90 - lat)
  const theta = THREE.MathUtils.degToRad(lng + 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

function buildRouteCurve(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
) {
  const start = latLngToVector3(from.lat, from.lng, SURFACE_RADIUS).normalize()
  const end = latLngToVector3(to.lat, to.lng, SURFACE_RADIUS).normalize()
  const arcAngle = start.angleTo(end)
  // The longer the hop, the higher the arc climbs above the surface.
  const peak = 0.045 + (arcAngle / Math.PI) * 0.17
  const rotation = new THREE.Quaternion().setFromUnitVectors(start, end)
  const identity = new THREE.Quaternion()
  const points: THREE.Vector3[] = []
  const steps = 64

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps
    const orientation = new THREE.Quaternion().slerpQuaternions(identity, rotation, t)
    const direction = start.clone().applyQuaternion(orientation)
    const radius = SURFACE_RADIUS + Math.sin(Math.PI * t) * peak
    points.push(direction.multiplyScalar(radius))
  }

  return new THREE.CatmullRomCurve3(points)
}

const ROUTES: GlobeRouteEntry[] = GLOBE_ROUTES.map((route) => ({
  id: route.id,
  from: route.from.name,
  to: route.to.name,
  destinations: route.destinations,
  curve: buildRouteCurve(route.from, route.to),
}))

const EARTH_VERTEX = `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const EARTH_FRAGMENT = `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform sampler2D uSpecularMap;
  uniform sampler2D uCloudsMap;
  uniform vec3 uSunDirection;
  uniform vec3 uAtmosphereColor;
  uniform float uCloudOffset;
  uniform float uNightIntensity;
  uniform float uAmbient;

  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 normal = normalize(vWorldNormal);
    vec3 sunDir = normalize(uSunDirection);
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);

    float sunFacing = dot(normal, sunDir);
    float dayAmount = smoothstep(-0.2, 0.32, sunFacing);

    float oceanMask = smoothstep(0.35, 0.85, texture2D(uSpecularMap, vUv).r);
    vec3 dayColor = texture2D(uDayMap, vUv).rgb * 1.28;
    vec3 nightColor = texture2D(uNightMap, vUv).rgb;

    float cloudShadow = texture2D(uCloudsMap, vec2(fract(vUv.x + uCloudOffset), vUv.y)).a;

    float diffuse = uAmbient + (1.0 - uAmbient) * smoothstep(-0.1, 0.72, sunFacing);
    vec3 lit = dayColor * diffuse * (1.0 - cloudShadow * 0.3);
    lit += vec3(0.014, 0.045, 0.12) * oceanMask * (0.45 + 0.55 * smoothstep(-0.2, 0.5, sunFacing));

    float dusk = smoothstep(-0.08, 0.16, sunFacing) * (1.0 - smoothstep(0.2, 0.52, sunFacing));
    lit += dayColor * vec3(1.0, 0.5, 0.24) * dusk * 0.3;

    vec3 halfDir = normalize(sunDir + viewDir);
    float specBase = max(dot(normal, halfDir), 0.0);
    float glint = pow(specBase, 600.0) * 0.3 * oceanMask;
    glint *= smoothstep(0.0, 0.22, sunFacing);

    float rim = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.2);
    vec3 atmosphere = uAtmosphereColor * rim * (0.22 + 0.78 * smoothstep(-0.35, 0.42, sunFacing));

    vec3 night = nightColor * vec3(1.0, 0.84, 0.62) * uNightIntensity;
    night += dayColor * vec3(0.035, 0.06, 0.12);
    vec3 color = mix(night, lit, dayAmount);
    color += vec3(1.0, 0.92, 0.78) * glint;
    color += atmosphere;

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const CLOUD_VERTEX = `
  varying vec2 vUv;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const CLOUD_FRAGMENT = `
  uniform sampler2D uCloudsMap;
  uniform vec3 uSunDirection;
  uniform vec3 uLitColor;
  uniform vec3 uShadowColor;
  uniform float uOpacity;

  varying vec2 vUv;
  varying vec3 vWorldNormal;

  void main() {
    float density = texture2D(uCloudsMap, vUv).a;
    float sunFacing = dot(normalize(vWorldNormal), normalize(uSunDirection));
    float light = smoothstep(-0.24, 0.4, sunFacing);
    float dusk = smoothstep(-0.1, 0.2, sunFacing) * (1.0 - smoothstep(0.2, 0.5, sunFacing));
    vec3 color = mix(uShadowColor, uLitColor, light);
    color += vec3(1.0, 0.6, 0.34) * dusk * 0.35;
    gl_FragColor = vec4(color, density * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

const ROUTE_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ROUTE_FRAGMENT = `
  uniform vec3 uBaseColor;
  uniform vec3 uActiveColor;
  uniform float uTime;
  uniform float uSeed;
  uniform float uActive;
  uniform float uReveal;
  uniform float uFade;
  uniform float uSpeed;
  varying vec2 vUv;

  void main() {
    if (vUv.x > uReveal) discard;
    float x = vUv.x;

    float speed = mix(0.085, 0.16, uActive) * uSpeed;
    float head = fract(uTime * speed + uSeed);
    float behind = fract(head - x);
    float tail = smoothstep(0.32, 0.0, behind);
    float core = smoothstep(0.02, 0.0, behind);

    float dashPhase = fract(x * 30.0 - uTime * 0.35 + uSeed * 3.0);
    float dash = smoothstep(0.38, 0.52, dashPhase) * (1.0 - smoothstep(0.78, 0.92, dashPhase));

    float strength = 0.3 + dash * 0.32 + tail * 1.1 + core * 1.7;
    vec3 color = mix(uBaseColor, uActiveColor, uActive);
    float alpha = strength * (0.42 + uActive * 0.58) * uFade;
    gl_FragColor = vec4(color * (1.0 + tail * 1.2 + core * 1.8), alpha);
  }
`

const STAR_VERTEX = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float twinkle = 0.62 + 0.38 * sin(uTime * (0.55 + fract(aPhase) * 0.9) + aPhase);
    vColor = aColor;
    vTwinkle = twinkle;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (32.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
  }
`

const STAR_FRAGMENT = `
  varying vec3 vColor;
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float halo = smoothstep(0.5, 0.0, d);
    float alpha = pow(halo, 2.4) * vTwinkle;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const ATMOSPHERE_FRAGMENT = `
  uniform vec3 uColor;
  uniform float uStrength;
  uniform float uOffset;
  varying vec3 vNormal;

  void main() {
    float intensity = pow(max(uOffset - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.2);
    gl_FragColor = vec4(uColor * intensity * uStrength, 0.0);
  }
`

const RIM_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const RIM_FRAGMENT = `
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 viewDir = normalize(-vViewPosition);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 3.8);
    gl_FragColor = vec4(uColor * fresnel * 0.5, 0.0);
  }
`

// Additive glow materials use custom blending that leaves the canvas alpha
// untouched, so the transparent canvas never paints a hard disc over the page.
const GLOW_BLEND = {
  transparent: true,
  depthWrite: false,
  toneMapped: false,
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
} as const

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
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.25, 'rgba(255,255,255,0.72)')
    gradient.addColorStop(0.55, 'rgba(255,255,255,0.22)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function shortestAngle(from: number, to: number) {
  let delta = (to - from) % (Math.PI * 2)
  if (delta > Math.PI) delta -= Math.PI * 2
  if (delta < -Math.PI) delta += Math.PI * 2
  return delta
}

function scrollFadeValue(progress: number) {
  return 1 - THREE.MathUtils.smoothstep(progress, 0.03, 0.42)
}

function SceneReady({ onReady }: { onReady?: () => void }) {
  const fired = useRef(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true
    onReady?.()
  }, [onReady])

  return null
}

function GlobeSurface({
  quality,
  sunDirection,
  cloudOffset,
  cloudNearRef,
  cloudFarRef,
  onReady,
}: {
  quality: GlobeQuality
  sunDirection: THREE.Vector3
  cloudOffset: { value: number }
  cloudNearRef: RefObject<THREE.Group | null>
  cloudFarRef: RefObject<THREE.Group | null>
  onReady?: () => void
}) {
  const gl = useThree((state) => state.gl)
  const [dayMap, nightMap, specularMap, cloudsMap] = useLoader(THREE.TextureLoader, [
    '/textures/earth-blue-marble.jpg',
    '/textures/earth-night.jpg',
    '/textures/earth-specular.jpg',
    '/textures/earth-clouds.png',
  ]) as [THREE.Texture, THREE.Texture, THREE.Texture, THREE.Texture]

  useMemo(() => {
    const anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy())
    dayMap.colorSpace = THREE.SRGBColorSpace
    nightMap.colorSpace = THREE.SRGBColorSpace
    specularMap.colorSpace = THREE.NoColorSpace
    cloudsMap.colorSpace = THREE.NoColorSpace
    dayMap.anisotropy = anisotropy
    specularMap.anisotropy = Math.min(4, anisotropy)
    cloudsMap.anisotropy = Math.min(4, anisotropy)
    cloudsMap.wrapS = THREE.RepeatWrapping
  }, [dayMap, nightMap, specularMap, cloudsMap, gl])

  const earthMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: EARTH_VERTEX,
        fragmentShader: EARTH_FRAGMENT,
        uniforms: {
          uDayMap: { value: dayMap },
          uNightMap: { value: nightMap },
          uSpecularMap: { value: specularMap },
          uCloudsMap: { value: cloudsMap },
          uSunDirection: { value: sunDirection },
          uAtmosphereColor: { value: new THREE.Color('#2f7dff') },
          uCloudOffset: cloudOffset,
          uNightIntensity: { value: 1.8 },
          uAmbient: { value: 0.44 },
        },
      }),
    [dayMap, nightMap, specularMap, cloudsMap, sunDirection, cloudOffset],
  )

  const cloudMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CLOUD_VERTEX,
        fragmentShader: CLOUD_FRAGMENT,
        uniforms: {
          uCloudsMap: { value: cloudsMap },
          uSunDirection: { value: sunDirection },
          uLitColor: { value: new THREE.Color('#ffffff') },
          uShadowColor: { value: new THREE.Color('#2c4370') },
          uOpacity: { value: 0.66 },
        },
        transparent: true,
        depthWrite: false,
      }),
    [cloudsMap, sunDirection],
  )

  const cloudFarMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: CLOUD_VERTEX,
        fragmentShader: CLOUD_FRAGMENT,
        uniforms: {
          uCloudsMap: { value: cloudsMap },
          uSunDirection: { value: sunDirection },
          uLitColor: { value: new THREE.Color('#ffffff') },
          uShadowColor: { value: new THREE.Color('#39507e') },
          uOpacity: { value: 0.28 },
        },
        transparent: true,
        depthWrite: false,
      }),
    [cloudsMap, sunDirection],
  )

  const segments = quality === 'high' ? 128 : 64

  return (
    <>
      <mesh renderOrder={0} material={earthMaterial}>
        <sphereGeometry args={[1, segments, segments]} />
      </mesh>

      <group ref={cloudNearRef}>
        <mesh renderOrder={2} material={cloudMaterial}>
          <sphereGeometry args={[CLOUD_RADIUS, segments, segments]} />
        </mesh>
      </group>

      {quality === 'high' && (
        <group ref={cloudFarRef} rotation={[0, 1.7, 0]}>
          <mesh renderOrder={3} material={cloudFarMaterial}>
            <sphereGeometry args={[CLOUD_RADIUS + 0.008, segments, segments]} />
          </mesh>
        </group>
      )}

      <SceneReady onReady={onReady} />
    </>
  )
}

function AtmosphereHalo() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX,
        fragmentShader: ATMOSPHERE_FRAGMENT,
        uniforms: {
          uColor: { value: new THREE.Color('#2f7dff') },
          uStrength: { value: 0.5 },
          uOffset: { value: 0.62 },
        },
        side: THREE.BackSide,
        ...GLOW_BLEND,
      }),
    [],
  )

  return (
    <mesh scale={1.12} renderOrder={1}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function AtmosphereRim() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: RIM_VERTEX,
        fragmentShader: RIM_FRAGMENT,
        uniforms: { uColor: { value: new THREE.Color('#4d9bff') } },
        ...GLOW_BLEND,
      }),
    [],
  )

  return (
    <mesh scale={1.018} renderOrder={6}>
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}

function Starfield({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#d5e5ff'),
      new THREE.Color('#a3c7ff'),
      new THREE.Color('#ffe7cc'),
    ]

    for (let index = 0; index < count; index += 1) {
      const radius = 7 + Math.random() * 15
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[index * 3 + 1] = radius * Math.cos(phi)
      positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      const color = palette[Math.floor(Math.random() * palette.length)]
      const brightness = 0.65 + Math.random() * 0.35
      colors[index * 3] = color.r * brightness
      colors[index * 3 + 1] = color.g * brightness
      colors[index * 3 + 2] = color.b * brightness

      sizes[index] = 0.8 + Math.random() * 2.1
      phases[index] = Math.random() * Math.PI * 2
    }

    return { positions, colors, sizes, phases }
  }, [count])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPixelRatio: { value: 1 } }),
    [],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const points = pointsRef.current
    if (points) {
      points.rotation.y += dt * 0.006
      points.rotation.x = THREE.MathUtils.damp(points.rotation.x, state.pointer.y * 0.035, 1.6, dt)
    }
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
      materialRef.current.uniforms.uPixelRatio.value = state.gl.getPixelRatio()
    }
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[data.colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[data.sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[data.phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={STAR_VERTEX}
        fragmentShader={STAR_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function SpaceDust({ count, glowTexture }: { count: number; glowTexture: THREE.Texture }) {
  const pointsRef = useRef<THREE.Points>(null)

  const data = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#5aa9ff'),
      new THREE.Color('#9dc8ff'),
      new THREE.Color('#ff9a4d'),
      new THREE.Color('#a9b9ff'),
    ]

    for (let index = 0; index < count; index += 1) {
      const radius = 1.55 + Math.random() * 3.6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[index * 3 + 1] = radius * Math.cos(phi)
      positions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)

      const color = palette[Math.floor(Math.random() * palette.length)]
      const brightness = 0.6 + Math.random() * 0.4
      colors[index * 3] = color.r * brightness
      colors[index * 3 + 1] = color.g * brightness
      colors[index * 3 + 2] = color.b * brightness
    }

    return { positions, colors }
  }, [count])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const points = pointsRef.current
    if (!points) return
    points.rotation.y += dt * 0.016
    points.rotation.z = Math.sin(state.clock.elapsedTime * 0.07) * 0.08
    points.position.y = Math.sin(state.clock.elapsedTime * 0.23) * 0.12
  })

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={glowTexture}
        size={0.085}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.38}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

function Nebula({ glowTexture }: { glowTexture: THREE.Texture }) {
  return (
    <>
      <sprite position={[-2.6, 1.1, -5]} scale={[11, 11, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#1b47ff"
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
      <sprite position={[3.2, -1.4, -6]} scale={[10, 10, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#2f8bff"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
      <sprite position={[0.6, 0.3, -3]} scale={[7.6, 7.6, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#1a52ff"
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </>
  )
}

function Marker({
  lat,
  lng,
  active,
  phase,
  glowTexture,
}: {
  lat: number
  lng: number
  active: boolean
  phase: number
  glowTexture: THREE.Texture
}) {
  const ringRef = useRef<THREE.Mesh>(null)
  const ringMaterialRef = useRef<THREE.MeshBasicMaterial>(null)
  const haloRef = useRef<THREE.Mesh>(null)
  const haloMaterialRef = useRef<THREE.MeshBasicMaterial>(null)
  const dotRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Sprite>(null)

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
    const dt = Math.min(delta, 0.05)
    const elapsed = clock.elapsedTime
    const emphasis = active ? 1.95 : 1

    const primary = (elapsed * 0.4 + phase) % 1
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + primary * 2.3 * emphasis)
    }
    if (ringMaterialRef.current) {
      ringMaterialRef.current.opacity = (1 - primary) * (active ? 0.9 : 0.55)
    }

    const secondary = (elapsed * 0.4 + phase + 0.5) % 1
    if (haloRef.current) {
      haloRef.current.scale.setScalar(1 + secondary * 2.3 * emphasis)
    }
    if (haloMaterialRef.current) {
      haloMaterialRef.current.opacity = (1 - secondary) * (active ? 0.55 : 0.3)
    }

    if (dotRef.current) {
      const next = THREE.MathUtils.damp(dotRef.current.scale.x, emphasis, 5, dt)
      dotRef.current.scale.setScalar(next)
    }
    if (glowRef.current) {
      const next = THREE.MathUtils.damp(glowRef.current.scale.x, active ? 0.17 : 0.095, 5, dt)
      glowRef.current.scale.set(next, next, 1)
    }
  })

  return (
    <group position={position} quaternion={quaternion}>
      <sprite ref={glowRef} scale={[0.095, 0.095, 1]} position={[0, 0, 0.012]}>
        <spriteMaterial
          map={glowTexture}
          color={active ? '#ffb066' : '#6fb3ff'}
          transparent
          opacity={active ? 0.95 : 0.7}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>

      <mesh ref={dotRef}>
        <sphereGeometry args={[0.0115, 14, 14]} />
        <meshBasicMaterial color={active ? '#fff1e2' : '#ffd6ae'} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.034]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.0014, 0.0014, 0.068, 6]} />
        <meshBasicMaterial
          color={active ? HIGHLIGHT : ACCENT}
          transparent
          opacity={active ? 0.95 : 0.5}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 0, 0.003]}>
        <ringGeometry args={[0.017, 0.024, 40]} />
        <meshBasicMaterial
          ref={ringMaterialRef}
          color={HIGHLIGHT}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={haloRef} position={[0, 0, 0.002]}>
        <ringGeometry args={[0.028, 0.034, 40]} />
        <meshBasicMaterial
          ref={haloMaterialRef}
          color={ACCENT}
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {active && (
        <mesh position={[0, 0, 0.004]}>
          <ringGeometry args={[0.038, 0.044, 48]} />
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
  seed,
  index,
  activeRouteRef,
  glowTexture,
  scrollProgress,
}: {
  curve: THREE.CatmullRomCurve3
  seed: number
  index: number
  activeRouteRef: RefObject<number>
  glowTexture: THREE.Texture
  scrollProgress?: MotionValue<number>
}) {
  const spriteRef = useRef<THREE.Sprite>(null)
  const position = useMemo(() => new THREE.Vector3(), [])
  const coolColor = useMemo(() => new THREE.Color('#7dbdff'), [])
  const hotColor = useMemo(() => new THREE.Color('#ffb066'), [])

  useFrame(({ clock }, delta) => {
    const sprite = spriteRef.current
    if (!sprite) return
    const dt = Math.min(delta, 0.05)
    const active = activeRouteRef.current === index
    const progress = THREE.MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1)
    const fade = scrollFadeValue(progress)
    const speed = active ? 0.19 : 0.1
    const t = (clock.elapsedTime * speed + seed) % 1
    curve.getPointAt(t, position)
    sprite.position.copy(position)

    const nextScale =
      THREE.MathUtils.damp(sprite.scale.x, (active ? 0.12 : 0.075) * fade, 4, dt) || 0.0001
    sprite.scale.set(Math.max(nextScale, 0.0001), Math.max(nextScale, 0.0001), 1)

    const material = sprite.material as THREE.SpriteMaterial
    material.color.lerp(active ? hotColor : coolColor, Math.min(1, dt * 5))
    material.opacity = THREE.MathUtils.damp(
      material.opacity,
      (active ? 0.95 : 0.62) * fade,
      4,
      dt,
    )
  })

  return (
    <sprite ref={spriteRef} scale={[0.075, 0.075, 1]}>
      <spriteMaterial
        map={glowTexture}
        color="#7dbdff"
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  )
}

function Routes({
  activeSlug,
  quality,
  glowTexture,
  activeRouteRef,
  scrollProgress,
}: {
  activeSlug: string | null
  quality: GlobeQuality
  glowTexture: THREE.Texture
  activeRouteRef: RefObject<number>
  scrollProgress?: MotionValue<number>
}) {
  const routes = useMemo(
    () =>
      ROUTES.map((route, index) => ({
        id: route.id,
        destinations: route.destinations,
        curve: route.curve,
        geometry: new THREE.TubeGeometry(
          route.curve,
          quality === 'high' ? 160 : 96,
          0.0048,
          6,
          false,
        ),
        material: new THREE.ShaderMaterial({
          vertexShader: ROUTE_VERTEX,
          fragmentShader: ROUTE_FRAGMENT,
          uniforms: {
            uBaseColor: { value: new THREE.Color(ACCENT) },
            uActiveColor: { value: new THREE.Color(HIGHLIGHT) },
            uTime: { value: 0 },
            uSeed: { value: (index / ROUTES.length) * 0.83 + 0.08 },
            uActive: { value: 0 },
            uReveal: { value: 0 },
            uFade: { value: 1 },
            uSpeed: { value: 0.78 + (index % 3) * 0.16 },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          toneMapped: false,
        }),
      })),
    [quality],
  )

  const mappedIndex = useMemo(
    () =>
      activeSlug
        ? ROUTES.findIndex((route) => route.destinations.includes(activeSlug))
        : -1,
    [activeSlug],
  )

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = clock.elapsedTime
    const progress = THREE.MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1)
    const fade = scrollFadeValue(progress)
    const autoIndex = Math.floor(elapsed / ROUTE_CYCLE) % ROUTES.length
    const activeIndex = mappedIndex >= 0 ? mappedIndex : autoIndex
    activeRouteRef.current = activeIndex

    routes.forEach((route, index) => {
      const active = index === activeIndex
      const reveal = THREE.MathUtils.clamp((elapsed - 0.35 - index * 0.3) / 1.7, 0, 1)
      const eased = 1 - Math.pow(1 - reveal, 3)
      const uniforms = route.material.uniforms
      uniforms.uTime.value = elapsed
      uniforms.uReveal.value = eased
      uniforms.uFade.value = fade
      uniforms.uActive.value = THREE.MathUtils.damp(
        uniforms.uActive.value,
        active ? 1 : 0,
        3.2,
        dt,
      )
    })
  })

  return (
    <group>
      {routes.map((route) => (
        <mesh
          key={route.id}
          geometry={route.geometry}
          material={route.material}
          renderOrder={5}
        />
      ))}
      {routes.map((route, index) => (
        <RoutePulse
          key={`pulse-${route.id}`}
          curve={route.curve}
          seed={index * 0.17 + 0.05}
          index={index}
          activeRouteRef={activeRouteRef}
          glowTexture={glowTexture}
          scrollProgress={scrollProgress}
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
  geometry.scale(0.055, 0.055, 0.055)
  geometry.computeVertexNormals()
  return geometry
}

function Flights({
  glowTexture,
  activeRouteRef,
  scrollProgress,
}: {
  glowTexture: THREE.Texture
  activeRouteRef: RefObject<number>
  scrollProgress?: MotionValue<number>
}) {
  const groupRefs = useRef<(THREE.Group | null)[]>([])
  const geometry = useMemo(createPlaneGeometry, [])

  const planes = useMemo(() => {
    const coolColor = new THREE.Color('#dbe9ff')
    const hotColor = new THREE.Color('#ffe3c4')
    const coolEmissive = new THREE.Color('#3f7fe0')
    const hotEmissive = new THREE.Color('#ff8a2b')

    return ROUTES.map((route) =>
      new THREE.MeshStandardMaterial({
        color: coolColor.clone(),
        emissive: coolEmissive.clone(),
        emissiveIntensity: 0.45,
        roughness: 0.4,
        metalness: 0.2,
      }),
    ).map((material, index) => ({
      route: ROUTES[index],
      index,
      material,
      colors: { coolColor, hotColor, coolEmissive, hotEmissive },
      glowMaterial: new THREE.SpriteMaterial({
        map: glowTexture,
        color: '#7dbdff',
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    }))
  }, [glowTexture])

  const temps = useMemo(
    () => ({
      position: new THREE.Vector3(),
      tangent: new THREE.Vector3(),
      forward: new THREE.Vector3(),
      up: new THREE.Vector3(),
      right: new THREE.Vector3(),
      basis: new THREE.Matrix4(),
      coolGlow: new THREE.Color('#7dbdff'),
      hotGlow: new THREE.Color('#ffb066'),
      scale: new Float32Array(ROUTES.length).fill(0.8),
    }),
    [],
  )

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = clock.elapsedTime
    const progress = THREE.MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1)
    const fade = scrollFadeValue(progress)
    const activeIndex = activeRouteRef.current

    planes.forEach((plane, index) => {
      const group = groupRefs.current[index]
      if (!group) return
      const active = index === activeIndex
      const curve = plane.route.curve

      const speed = active ? 0.115 : 0.062
      const offset = active ? 0.36 : index * 0.21 + 0.08
      const t = (elapsed * speed + offset) % 1
      const edge = THREE.MathUtils.smoothstep(t, 0, 0.05) * (1 - THREE.MathUtils.smoothstep(t, 0.93, 1))

      curve.getPointAt(t, temps.position)
      curve.getTangentAt(t, temps.tangent).normalize()

      temps.forward.copy(temps.tangent)
      temps.up.copy(temps.position).normalize()
      temps.right.crossVectors(temps.forward, temps.up)
      if (temps.right.lengthSq() < 1e-6) temps.right.set(1, 0, 0)
      temps.right.normalize()
      temps.up.crossVectors(temps.right, temps.forward).normalize()
      temps.basis.makeBasis(temps.right, temps.forward, temps.up)

      group.position.copy(temps.position)
      group.quaternion.setFromRotationMatrix(temps.basis)

      const targetScale = (active ? 1.25 : 0.85) * edge * fade
      const nextScale = THREE.MathUtils.damp(temps.scale[index], targetScale, 6, dt)
      temps.scale[index] = nextScale
      group.scale.setScalar(Math.max(nextScale, 0.0001))

      const blend = Math.min(1, dt * 4)
      plane.material.color.lerp(active ? plane.colors.hotColor : plane.colors.coolColor, blend)
      plane.material.emissive.lerp(
        active ? plane.colors.hotEmissive : plane.colors.coolEmissive,
        blend,
      )
      plane.material.emissiveIntensity = THREE.MathUtils.damp(
        plane.material.emissiveIntensity,
        active ? 0.95 : 0.4,
        4,
        dt,
      )
      plane.glowMaterial.color.lerp(active ? temps.hotGlow : temps.coolGlow, blend)
      plane.glowMaterial.opacity = THREE.MathUtils.damp(
        plane.glowMaterial.opacity,
        (active ? 0.95 : 0.55) * edge * fade,
        4,
        dt,
      )
    })
  })

  return (
    <>
      {planes.map((plane) => (
        <group
          key={plane.route.id}
          ref={(node) => {
            groupRefs.current[plane.index] = node
          }}
        >
          <mesh geometry={geometry} material={plane.material} />
          <sprite material={plane.glowMaterial} scale={[0.15, 0.15, 1]} position={[0, 0, -0.01]} />
        </group>
      ))}
    </>
  )
}

function MarkerProjector({
  spinRef,
  projectionsRef,
  scrollProgress,
}: {
  spinRef: RefObject<THREE.Group | null>
  projectionsRef: RefObject<GlobeProjectionMap>
  scrollProgress?: MotionValue<number>
}) {
  const local = useMemo(
    () =>
      GLOBE_DESTINATIONS.map((destination) => ({
        slug: destination.slug,
        position: latLngToVector3(destination.lat, destination.lng, SURFACE_RADIUS),
      })),
    [],
  )
  const world = useMemo(() => new THREE.Vector3(), [])
  const normal = useMemo(() => new THREE.Vector3(), [])
  const toCamera = useMemo(() => new THREE.Vector3(), [])

  useFrame(({ camera }) => {
    const spin = spinRef.current
    if (!spin) return
    spin.updateWorldMatrix(true, false)
    const progress = THREE.MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1)
    const scrollFade = scrollFadeValue(progress)

    for (const item of local) {
      world.copy(item.position).applyMatrix4(spin.matrixWorld)
      normal.copy(world).normalize()
      toCamera.copy(camera.position).sub(world).normalize()
      const visibility =
        THREE.MathUtils.smoothstep(normal.dot(toCamera), 0.04, 0.3) * scrollFade
      const projected = world.project(camera)
      const entry = projectionsRef.current[item.slug]
      if (!entry) continue
      entry.x = (projected.x * 0.5 + 0.5) * 100
      entry.y = (-projected.y * 0.5 + 0.5) * 100
      entry.visibility = visibility
    }
  })

  return null
}

function CameraRig({
  spinRef,
  selectedSlug,
  scrollProgress,
}: {
  spinRef: RefObject<THREE.Group | null>
  selectedSlug: string | null
  scrollProgress?: MotionValue<number>
}) {
  const camera = useThree((state) => state.camera)
  const azimuth = useRef(0)
  const polar = useRef(CAMERA_BASE_POLAR)
  const distance = useRef(BASE_DISTANCE)
  const orbitPhase = useRef(0)

  const focusLocal = useMemo(() => {
    const destination = getGlobeDestination(selectedSlug)
    return destination ? latLngToVector3(destination.lat, destination.lng, 1) : null
  }, [selectedSlug])
  const focusWorld = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    const progress = THREE.MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1)

    let targetAzimuth: number
    let targetPolar: number
    let targetDistance: number

    const spin = spinRef.current
    if (focusLocal && spin) {
      // Glide the camera around to face the chosen destination while it is tracked.
      spin.updateWorldMatrix(true, false)
      focusWorld.copy(focusLocal).applyMatrix4(spin.matrixWorld).normalize()
      targetAzimuth = Math.atan2(focusWorld.x, focusWorld.z) + state.pointer.x * 0.02
      targetPolar = THREE.MathUtils.clamp(
        Math.acos(THREE.MathUtils.clamp(focusWorld.y, -1, 1)),
        CAMERA_FOCUS_POLAR_MIN,
        CAMERA_FOCUS_POLAR_MAX,
      )
      targetDistance = BASE_DISTANCE - 0.62
    } else {
      orbitPhase.current += dt * 0.035
      targetAzimuth = orbitPhase.current + state.pointer.x * 0.09
      targetPolar =
        CAMERA_BASE_POLAR +
        Math.sin(elapsed * 0.12) * 0.02 +
        state.pointer.y * 0.05
      targetDistance = BASE_DISTANCE + progress * 1.75
    }

    const ease = 1 - Math.exp(-2.1 * dt)
    azimuth.current += shortestAngle(azimuth.current, targetAzimuth) * ease
    polar.current += (targetPolar - polar.current) * ease
    distance.current += (targetDistance - distance.current) * (1 - Math.exp(-1.7 * dt))

    const sinPolar = Math.sin(polar.current)
    camera.position.set(
      distance.current * sinPolar * Math.sin(azimuth.current),
      distance.current * Math.cos(polar.current),
      distance.current * sinPolar * Math.cos(azimuth.current),
    )
    camera.lookAt(0, 0, 0)
  })

  return null
}

function Scene({
  activeSlug,
  selectedSlug,
  quality,
  onReady,
  projectionsRef,
  scrollProgress,
}: {
  activeSlug: string | null
  selectedSlug: string | null
  quality: GlobeQuality
  onReady?: () => void
  projectionsRef: RefObject<GlobeProjectionMap>
  scrollProgress?: MotionValue<number>
}) {
  const spinRef = useRef<THREE.Group>(null)
  const parallaxRef = useRef<THREE.Group>(null)
  const floatRef = useRef<THREE.Group>(null)
  const cloudNearRef = useRef<THREE.Group>(null)
  const cloudFarRef = useRef<THREE.Group>(null)
  const activeRouteRef = useRef(0)
  const spinSpeed = useRef(EARTH_SPIN)

  const cloudOffset = useMemo(() => ({ value: 0 }), [])
  const glowTexture = useMemo(createGlowTexture, [])
  const sunLightPosition = useMemo(
    () => SUN_POSITION.clone().multiplyScalar(9),
    [],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime

    // The planet keeps turning; when a destination is selected the spin eases
    // off so the camera can hold it steady in view.
    const targetSpin = selectedSlug ? 0 : EARTH_SPIN
    spinSpeed.current = THREE.MathUtils.damp(spinSpeed.current, targetSpin, 2.6, dt)
    if (spinRef.current) {
      spinRef.current.rotation.y += spinSpeed.current * dt
    }

    if (cloudNearRef.current) cloudNearRef.current.rotation.y += CLOUD_NEAR_SPIN * dt
    if (cloudFarRef.current) cloudFarRef.current.rotation.y += CLOUD_FAR_SPIN * dt
    cloudOffset.value = (cloudNearRef.current?.rotation.y ?? 0) / (Math.PI * 2)

    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(elapsed * 0.48) * 0.022
      floatRef.current.rotation.z = Math.sin(elapsed * 0.33) * 0.012
    }

    if (parallaxRef.current) {
      parallaxRef.current.rotation.x = THREE.MathUtils.damp(
        parallaxRef.current.rotation.x,
        -state.pointer.y * 0.045,
        2.2,
        dt,
      )
      parallaxRef.current.rotation.y = THREE.MathUtils.damp(
        parallaxRef.current.rotation.y,
        state.pointer.x * 0.06,
        2.2,
        dt,
      )
    }
  })

  const starCount = quality === 'high' ? 1300 : 560
  const dustCount = quality === 'high' ? 100 : 44

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight
        position={sunLightPosition}
        intensity={2.2}
        color="#fff4e2"
      />

      <Starfield count={starCount} />
      <SpaceDust count={dustCount} glowTexture={glowTexture} />
      <Nebula glowTexture={glowTexture} />

      <group ref={parallaxRef}>
        <group ref={floatRef}>
          <group rotation={[0, 0, TILT]}>
            <group ref={spinRef} rotation={[0, INITIAL_SPIN, 0]}>
              <Suspense fallback={null}>
                <GlobeSurface
                  quality={quality}
                  sunDirection={SUN_POSITION}
                  cloudOffset={cloudOffset}
                  cloudNearRef={cloudNearRef}
                  cloudFarRef={cloudFarRef}
                  onReady={onReady}
                />
                <Routes
                  activeSlug={activeSlug}
                  quality={quality}
                  glowTexture={glowTexture}
                  activeRouteRef={activeRouteRef}
                  scrollProgress={scrollProgress}
                />
                <Flights
                  glowTexture={glowTexture}
                  activeRouteRef={activeRouteRef}
                  scrollProgress={scrollProgress}
                />
              </Suspense>

              {GLOBE_DESTINATIONS.map((destination, index) => (
                <Marker
                  key={destination.slug}
                  lat={destination.lat}
                  lng={destination.lng}
                  active={activeSlug === destination.slug}
                  phase={index * 0.37}
                  glowTexture={glowTexture}
                />
              ))}
            </group>
          </group>

          <AtmosphereHalo />
          <AtmosphereRim />
        </group>
      </group>

      <MarkerProjector
        spinRef={spinRef}
        projectionsRef={projectionsRef}
        scrollProgress={scrollProgress}
      />
      <CameraRig
        spinRef={spinRef}
        selectedSlug={selectedSlug}
        scrollProgress={scrollProgress}
      />
    </>
  )
}

export default function GlobeCanvas({
  activeSlug,
  selectedSlug,
  quality,
  onReady,
  onFail,
  onClearSelection,
  projectionsRef,
  scrollProgress,
  active: isActive = true,
}: {
  activeSlug: string | null
  selectedSlug: string | null
  quality: GlobeQuality
  onReady?: () => void
  onFail?: () => void
  onClearSelection?: () => void
  projectionsRef: RefObject<GlobeProjectionMap>
  scrollProgress?: MotionValue<number>
  active?: boolean
}) {
  return (
    <Canvas
      dpr={quality === 'high' ? [1, 1.75] : [1, 1.25]}
      frameloop={isActive ? 'always' : 'never'}
      // The hero scales this stage with a CSS transform on scroll; re-measuring
      // on scroll would shrink the canvas to the transformed size and leave it
      // off-centre inside the stage.
      resize={{ scroll: false }}
      gl={{
        antialias: quality === 'high',
        alpha: true,
        powerPreference: 'high-performance',
      }}
      camera={{ fov: 35, position: [0, 0.06, BASE_DISTANCE], near: 0.1, far: 120 }}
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
      onPointerMissed={() => onClearSelection?.()}
      // The additive nebula lifts the whole canvas slightly, so when the hero
      // scales the stage down on scroll a hard rectangular edge would show.
      // Feathering the outer ring keeps the space glow seamless at any scale.
      style={{
        background: 'transparent',
        maskImage:
          'radial-gradient(ellipse 50% 50% at 50% 50%, #000 82%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 50% 50% at 50% 50%, #000 82%, transparent 100%)',
      }}
    >
      <Suspense fallback={null}>
        <Scene
          activeSlug={activeSlug}
          selectedSlug={selectedSlug}
          quality={quality}
          onReady={onReady}
          projectionsRef={projectionsRef}
          scrollProgress={scrollProgress}
        />
      </Suspense>
    </Canvas>
  )
}
