import { Suspense, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Edges,
  Environment,
  Grid,
  Lightformer,
  Line,
  PerformanceMonitor,
  RoundedBox,
} from '@react-three/drei'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import { JOURNEY, robotById, type RobotId } from '../data/content'
import { Robot, type Action } from './Robot'
import { makeCodeScreen, makeGlowTexture, makeUiBlock } from './textures'

export type View = 'hero' | 'overview' | RobotId | 'contact'

interface FactoryProps {
  view: View
  hovered: RobotId | null
  setHovered: (id: RobotId | null) => void
  onSelect: (id: RobotId) => void
  bubbleFor: (id: RobotId) => string | null
  compact: boolean
  paused?: boolean
}

interface Station {
  id: RobotId
  pos: [number, number, number]
  rotY: number
  action: Action
  seated?: boolean
  scale?: number
  walk?: { from: [number, number, number]; to: [number, number, number] }
}

const STATIONS: Station[] = [
  { id: 'code', pos: [-4.1, 0, 0.1], rotY: 0.55, action: 'type', seated: true },
  { id: 'brain', pos: [-2.05, 0, -2.0], rotY: 0.25, action: 'think' },
  { id: 'boss', pos: [0, 0, 1.0], rotY: 0, action: 'wave', scale: 1.12 },
  { id: 'design', pos: [1.85, 0, -2.0], rotY: 0.55, action: 'build' },
  { id: 'data', pos: [3.3, 0, -1.4], rotY: -0.5, action: 'carry', walk: { from: [3.3, 0, -1.4], to: [4.35, 0, 0.55] } },
]
const stationOf = (id: RobotId) => STATIONS.find((s) => s.id === id)!

export default function Factory(props: FactoryProps) {
  const [fx, setFx] = useState(true)
  const [dpr, setDpr] = useState(1.6)
  return (
    <Canvas
      dpr={[1, dpr]}
      frameloop={props.paused ? 'never' : 'always'}
      camera={{ fov: 40, position: [0, 3.8, 11], near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => props.setHovered(null)}
      aria-hidden
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1)
          setFx(false)
        }}
      />
      <color attach="background" args={['#04060f']} />
      <fog attach="fog" args={['#04060f', 11, 26]} />
      <Suspense fallback={null}>
        <Scene {...props} />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={2.4} color="#7c5cff" position={[-6, 3, -3]} scale={[4, 7, 1]} />
          <Lightformer form="rect" intensity={2.4} color="#38e1ff" position={[6, 3, -2]} scale={[4, 7, 1]} />
          <Lightformer form="ring" intensity={3} color="#ffffff" position={[0, 7, 2]} scale={5} />
          <Lightformer form="rect" intensity={1.2} color="#dfe6ff" position={[0, 1.5, 9]} scale={[12, 2, 1]} />
        </Environment>
      </Suspense>
      {fx && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.82} luminanceSmoothing={0.2} intensity={0.85} radius={0.7} />
          <Vignette eskil={false} offset={0.2} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  )
}

function Scene({ view, hovered, setHovered, onSelect, bubbleFor, compact }: FactoryProps) {
  const registry = useMemo(() => new Map<RobotId, THREE.Object3D>(), [])
  const activeId = view !== 'hero' && view !== 'overview' ? (view === 'contact' ? 'boss' : view) : null

  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={['#a9b8ff', '#0a0f2a', 0.6]} />
      <directionalLight position={[3, 8, 6]} intensity={1.3} color="#eef1ff" />
      <PointerLight />
      <CameraRig view={view} registry={registry} compact={compact} />

      <Floor />
      <Circuits />
      <Walls />
      <Particles />
      <FloatingSnippets />

      {STATIONS.map((s) => {
        const def = robotById(s.id)
        const lit = hovered === s.id || activeId === s.id
        return (
          <group key={s.id}>
            <StationPad pos={s.walk ? midpoint(s.walk.from, s.walk.to) : s.pos} accent={def.accent} lit={lit} wide={!!s.walk} />
            <pointLight position={[s.pos[0], 2.4, s.pos[2] + 0.6]} color={def.accent} intensity={lit ? 9 : 4} distance={4.5} decay={2} />
            <RegisteredRobot
              registry={registry}
              station={s}
              hovered={hovered === s.id}
              active={activeId === s.id}
              bubble={bubbleFor(s.id)}
              onHover={(h) => setHovered(h ? s.id : null)}
              onSelect={() => onSelect(s.id)}
            />
          </group>
        )
      })}

      <CodeDesk station={stationOf('code')} />
      <NeuralNet station={stationOf('brain')} />
      <HoloWebsite station={stationOf('design')} />
      <DataLab station={stationOf('data')} />
      <JourneyGlobe station={stationOf('boss')} />

      <ContactShadows position={[0, 0.006, 0]} opacity={0.55} scale={18} blur={2.2} far={3} resolution={512} color="#000010" />
    </>
  )
}

function RegisteredRobot({
  registry,
  station: s,
  hovered,
  active,
  bubble,
  onHover,
  onSelect,
}: {
  registry: Map<RobotId, THREE.Object3D>
  station: Station
  hovered: boolean
  active: boolean
  bubble: string | null
  onHover: (h: boolean) => void
  onSelect: () => void
}) {
  const g = useRef<THREE.Group>(null!)
  useFrame(() => {
    const robot = g.current?.children[0]
    if (robot && registry.get(s.id) !== robot) registry.set(s.id, robot)
  })
  return (
    <group ref={g}>
      <Robot
        def={robotById(s.id)}
        action={s.action}
        position={s.pos}
        rotationY={s.rotY}
        seated={s.seated}
        scale={s.scale}
        walk={s.walk}
        hovered={hovered}
        active={active}
        showBubble={bubble}
        onHover={onHover}
        onSelect={onSelect}
        phase={STATIONS.indexOf(s) * 1.37}
      />
    </group>
  )
}

/* ─────────────────────────── camera ─────────────────────────── */

function CameraRig({ view, registry, compact }: { view: View; registry: Map<RobotId, THREE.Object3D>; compact: boolean }) {
  const { camera } = useThree()
  const look = useRef(new THREE.Vector3(0, 1, -0.5))
  const goalPos = useMemo(() => new THREE.Vector3(), [])
  const goalLook = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const p = state.pointer
    const id: RobotId | null = view === 'contact' ? 'boss' : view === 'hero' || view === 'overview' ? null : view
    if (view === 'hero') {
      const a = Math.sin(t * 0.07) * 0.32
      goalPos.set(Math.sin(a) * 11.5 + p.x * 0.5, 4.2 + p.y * 0.25, Math.cos(a) * 11.5)
      goalLook.set(0, 0.9, -0.6)
    } else if (id) {
      const obj = registry.get(id)
      const r = obj ? obj.position : new THREE.Vector3(...stationOf(id).pos)
      const seated = id === 'code'
      const lift = seated ? 0.35 : 0
      const up = seated ? 0.95 : 0
      const back = seated ? 0.8 : 0
      if (compact) {
        goalLook.set(r.x, 0.55 + lift, r.z)
        goalPos.set(r.x + p.x * 0.15, 1.6 + lift + up, r.z + 4.2 + back)
      } else {
        goalLook.set(r.x + 1.0, 0.95 + lift, r.z)
        goalPos.set(r.x + 1.3 + p.x * 0.2, 1.55 + up + p.y * 0.1, r.z + 3.7 + back)
      }
    } else {
      goalPos.set(p.x * 0.6, 3.1 + p.y * 0.3, compact ? 12.5 : 9.4)
      goalLook.set(0, 0.85, -0.6)
    }
    const k = view === 'hero' ? 1.2 : 2.6
    camera.position.x = THREE.MathUtils.damp(camera.position.x, goalPos.x, k, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, goalPos.y, k, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, goalPos.z, k, dt)
    look.current.lerp(goalLook, 1 - Math.exp(-k * dt))
    camera.lookAt(look.current)
  })
  return null
}

/** A soft light that follows the visitor's cursor across the lab floor. */
function PointerLight() {
  const light = useRef<THREE.PointLight>(null!)
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.4), [])
  const hit = useMemo(() => new THREE.Vector3(), [])
  useFrame((state, dt) => {
    state.raycaster.setFromCamera(state.pointer, state.camera)
    if (state.raycaster.ray.intersectPlane(plane, hit)) {
      light.current.position.x = THREE.MathUtils.damp(light.current.position.x, hit.x, 4, dt)
      light.current.position.z = THREE.MathUtils.damp(light.current.position.z, hit.z, 4, dt)
    }
  })
  return <pointLight ref={light} position={[0, 1.4, 2]} color="#8ea2ff" intensity={6} distance={5} decay={2} />
}

/* ─────────────────────────── environment ─────────────────────────── */

function Floor() {
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position-y={0}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#080d24" metalness={0.75} roughness={0.32} />
      </mesh>
      <Grid
        position={[0, 0.003, 0]}
        args={[40, 40]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#16224f"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#3a3a9e"
        fadeDistance={24}
        fadeStrength={1.4}
        infiniteGrid
      />
    </>
  )
}

function StationPad({ pos, accent, lit, wide }: { pos: [number, number, number]; accent: string; lit: boolean; wide?: boolean }) {
  const ring = useRef<THREE.Mesh>(null!)
  useFrame((s) => {
    ring.current.rotation.z = s.clock.elapsedTime * 0.3
  })
  const r = wide ? 1.55 : 0.95
  return (
    <group position={[pos[0], 0, pos[2]]}>
      <mesh position-y={0.02}>
        <cylinderGeometry args={[r, r + 0.05, 0.04, 64]} />
        <meshStandardMaterial color="#0d1433" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh ref={ring} rotation-x={-Math.PI / 2} position-y={0.045}>
        <ringGeometry args={[r - 0.06, r - 0.03, 64, 1, 0, Math.PI * 1.6]} />
        <meshBasicMaterial color={accent} toneMapped={false} transparent opacity={lit ? 1 : 0.55} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.044}>
        <ringGeometry args={[r * 0.55, r * 0.56, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.25} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Walls() {
  const panels = useMemo(() => {
    const out: { x: number; z: number; ry: number; c: string }[] = []
    const n = 9
    for (let i = 0; i < n; i++) {
      const a = -1.15 + (i / (n - 1)) * 2.3
      out.push({ x: Math.sin(a) * 8.5, z: -1 - Math.cos(a) * 6.5, ry: -a * 0.8, c: i % 2 ? '#38e1ff' : '#8b5cf6' })
    }
    return out
  }, [])
  return (
    <group>
      {panels.map((p, i) => (
        <group key={i} position={[p.x, 2.4, p.z]} rotation-y={p.ry}>
          <mesh>
            <boxGeometry args={[1.85, 4.8, 0.04]} />
            <meshPhysicalMaterial color="#6d7cff" transparent opacity={0.07} roughness={0.05} metalness={0.2} />
            <Edges color={p.c} threshold={15} />
          </mesh>
          <mesh position={[0.98, 0, 0]}>
            <boxGeometry args={[0.035, 4.8, 0.035]} />
            <meshBasicMaterial color={p.c} toneMapped={false} />
          </mesh>
          <mesh position={[0, -1.2, 0.03]}>
            <planeGeometry args={[1.4, 0.02]} />
            <meshBasicMaterial color={p.c} transparent opacity={0.5} toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 5.6, -1.5]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[6.5, 0.03, 8, 120]} />
        <meshBasicMaterial color="#7c5cff" toneMapped={false} />
      </mesh>
      <mesh position={[0, 4.6, -0.5]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[2.4, 0.02, 8, 80]} />
        <meshBasicMaterial color="#38e1ff" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Circuits() {
  const paths = useMemo(() => {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const out: { pts: [number, number, number][]; c: string; speed: number }[] = []
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2
      let x = Math.cos(a) * 1.4
      let z = Math.sin(a) * 1.4 - 0.4
      const pts: [number, number, number][] = [[x, 0.008, z]]
      let horiz = rnd() > 0.5
      for (let k = 0; k < 4; k++) {
        const len = 0.8 + rnd() * 2.2
        if (horiz) x += Math.sign(Math.cos(a) || 1) * len
        else z += Math.sign(Math.sin(a) || 1) * len
        pts.push([x, 0.008, z])
        horiz = !horiz
      }
      out.push({ pts, c: i % 3 === 0 ? '#a78bfa' : '#38e1ff', speed: 0.8 + rnd() * 1.4 })
    }
    return out
  }, [])
  return (
    <group>
      {paths.map((p, i) => (
        <Trace key={i} {...p} />
      ))}
    </group>
  )
}

function Trace({ pts, c, speed }: { pts: [number, number, number][]; c: string; speed: number }) {
  const ref = useRef<{ material: { dashOffset: number } }>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.material.dashOffset -= dt * speed
  })
  return (
    <>
      <Line points={pts} color="#1a2a6e" lineWidth={1.2} transparent opacity={0.8} />
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <Line ref={ref as any} points={pts} color={c} lineWidth={2.2} dashed dashSize={0.35} gapSize={3.2} toneMapped={false} />
    </>
  )
}

function Particles({ count = 520 }) {
  const ref = useRef<THREE.Points>(null!)
  const tex = useMemo(() => makeGlowTexture(64), [])
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = Math.random() * 6
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 1
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [count])
  useFrame((_, dt) => {
    const a = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < count; i++) {
      let y = a.getY(i) + dt * (0.06 + (i % 7) * 0.012)
      if (y > 6) y = 0
      a.setY(i, y)
    }
    a.needsUpdate = true
    ref.current.rotation.y += dt * 0.01
  })
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        map={tex}
        size={0.07}
        color="#a9b8ff"
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

function FloatingSnippets() {
  const items = useMemo(
    () =>
      [
        { x: -6.2, z: -3.5, c: '#38e1ff', s: 0 },
        { x: -1.0, z: -5.0, c: '#a78bfa', s: 2 },
        { x: 5.8, z: -3.2, c: '#38e1ff', s: 4 },
        { x: 7.2, z: 0.5, c: '#a78bfa', s: 6 },
        { x: -7.4, z: 0.8, c: '#a78bfa', s: 8 },
      ].map((o) => ({ ...o, screen: makeCodeScreen(o.c, o.s, 384, 160) })),
    [],
  )
  const refs = useRef<THREE.Mesh[]>([])
  useFrame((st) => {
    const t = st.clock.elapsedTime
    items.forEach((o, i) => {
      const m = refs.current[i]
      if (!m) return
      m.position.y = 1.6 + ((t * 0.12 + i * 0.7) % 3.2)
      ;(m.material as THREE.MeshBasicMaterial).opacity = 0.42 * Math.sin((((t * 0.12 + i * 0.7) % 3.2) / 3.2) * Math.PI)
      if (i % 2 === 0) o.screen.update(t * 0.5)
    })
  })
  return (
    <>
      {items.map((o, i) => (
        <mesh key={i} ref={(m) => m && (refs.current[i] = m)} position={[o.x, 2, o.z]} rotation-y={-o.x * 0.08}>
          <planeGeometry args={[1.5, 0.62]} />
          <meshBasicMaterial map={o.screen.tex} transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ))}
    </>
  )
}

/* ─────────────────────────── workstations ─────────────────────────── */

function CodeDesk({ station }: { station: Station }) {
  const accent = robotById('code').accent
  const screens = useMemo(() => [0, 1, 2].map((i) => makeCodeScreen(accent, i)), [accent])
  useFrame((s) => screens.forEach((sc, i) => sc.update(s.clock.elapsedTime + i * 3)))
  const metal = <meshStandardMaterial color="#c9d2ee" metalness={0.85} roughness={0.25} />
  return (
    <group position={station.pos} rotation-y={station.rotY}>
      {/* stool */}
      <mesh position-y={0.24}>
        <cylinderGeometry args={[0.05, 0.12, 0.46, 16]} />
        {metal}
      </mesh>
      <mesh position-y={0.47}>
        <cylinderGeometry args={[0.24, 0.22, 0.05, 32]} />
        <meshStandardMaterial color="#1a2250" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* desk */}
      <RoundedBox args={[1.55, 0.05, 0.55]} radius={0.02} position={[0, 0.82, 0.62]}>
        <meshPhysicalMaterial color="#dfe6ff" metalness={0.3} roughness={0.15} clearcoat={1} transparent opacity={0.85} />
      </RoundedBox>
      <mesh position={[0, 0.795, 0.9]}>
        <boxGeometry args={[1.5, 0.012, 0.01]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.4, 0.62]}>
          <boxGeometry args={[0.05, 0.8, 0.45]} />
          {metal}
        </mesh>
      ))}
      {/* glowing keyboard */}
      <mesh position={[0, 0.855, 0.5]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[0.55, 0.18]} />
        <meshBasicMaterial color={accent} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {/* holographic screens, facing the visitor */}
      {[
        { p: [-0.62, 1.1, 0.74], r: 0.5 },
        { p: [0, 1.12, 0.88], r: 0 },
        { p: [0.62, 1.1, 0.74], r: -0.5 },
      ].map((s, i) => (
        <group key={i} position={s.p as [number, number, number]} rotation-y={s.r}>
          <mesh>
            <planeGeometry args={[0.5, 0.36]} />
            <meshBasicMaterial map={screens[i].tex} transparent opacity={0.9} side={THREE.DoubleSide} toneMapped={false} />
          </mesh>
          <mesh position-y={-0.2}>
            <boxGeometry args={[0.5, 0.012, 0.012]} />
            <meshBasicMaterial color={accent} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function NeuralNet({ station }: { station: Station }) {
  const accent = robotById('brain').accent
  const group = useRef<THREE.Group>(null!)
  const { nodes, edges } = useMemo(() => {
    const layers = [4, 6, 6, 3]
    const nodes: THREE.Vector3[][] = layers.map((n, li) =>
      Array.from({ length: n }, (_, i) => {
        const a = -1.1 + li * 0.75
        const y = 1.05 + (i - (n - 1) / 2) * 0.26
        return new THREE.Vector3(Math.sin(a) * 1.15, y, Math.cos(a) * 0.65 + 0.1)
      }),
    )
    const edges: [THREE.Vector3, THREE.Vector3][] = []
    for (let l = 0; l < nodes.length - 1; l++) for (const a of nodes[l]) for (const b of nodes[l + 1]) edges.push([a, b])
    return { nodes, edges }
  }, [])
  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const arr = new Float32Array(edges.length * 6)
    edges.forEach(([a, b], i) => arr.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6))
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3))
    return g
  }, [edges])
  const pulses = useRef<THREE.Mesh[]>([])
  const pulseEdges = useMemo(() => Array.from({ length: 14 }, (_, i) => (i * 7) % edges.length), [edges])
  useFrame((s) => {
    const t = s.clock.elapsedTime
    group.current.rotation.y = Math.sin(t * 0.25) * 0.25
    pulses.current.forEach((m, i) => {
      if (!m) return
      const k = (t * 0.6 + i * 0.13) % 1
      const e = edges[(pulseEdges[i] + Math.floor(t * 0.6 + i * 0.13) * 5) % edges.length]
      m.position.lerpVectors(e[0], e[1], k)
    })
  })
  return (
    <group position={[station.pos[0], 0, station.pos[2]]} rotation-y={station.rotY}>
      <group ref={group}>
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color={accent} transparent opacity={0.22} toneMapped={false} />
        </lineSegments>
        {nodes.flat().map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.04, 14, 10]} />
            <meshBasicMaterial color={i % 5 === 0 ? '#e9e3ff' : accent} toneMapped={false} />
          </mesh>
        ))}
        {pulseEdges.map((_, i) => (
          <mesh key={i} ref={(m) => m && (pulses.current[i] = m)}>
            <sphereGeometry args={[0.025, 8, 6]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        ))}
      </group>
      {/* orbiting data rings */}
      <Spin speed={0.5} y={1.15}>
        <mesh rotation-x={Math.PI / 2.3}>
          <torusGeometry args={[0.95, 0.006, 6, 100]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
      </Spin>
      <Spin speed={-0.35} y={1.25}>
        <mesh rotation={[Math.PI / 1.8, 0.4, 0]}>
          <torusGeometry args={[1.1, 0.004, 6, 100]} />
          <meshBasicMaterial color="#38e1ff" transparent opacity={0.7} toneMapped={false} />
        </mesh>
      </Spin>
    </group>
  )
}

function Spin({ children, speed, y }: { children: React.ReactNode; speed: number; y: number }) {
  const g = useRef<THREE.Group>(null!)
  useFrame((_, dt) => (g.current.rotation.y += dt * speed))
  return (
    <group ref={g} position-y={y}>
      {children}
    </group>
  )
}

/** DESIGNBOT assembles a holographic website, block by block, on a loop. */
function HoloWebsite({ station }: { station: Station }) {
  const accent = robotById('design').accent
  const blocks = useMemo(
    () => [
      { ...makeUiBlock('nav', accent), w: 1.1, at: [0, 0.62, 0] },
      { ...makeUiBlock('hero', '#38e1ff'), w: 1.1, at: [0, 0.22, 0] },
      { ...makeUiBlock('card', accent), w: 0.52, at: [-0.29, -0.4, 0] },
      { ...makeUiBlock('chart', '#a78bfa'), w: 0.52, at: [0.29, -0.4, 0] },
    ],
    [accent],
  )
  const refs = useRef<THREE.Mesh[]>([])
  useFrame((s) => {
    const T = 9
    const t = s.clock.elapsedTime % T
    blocks.forEach((b, i) => {
      const m = refs.current[i]
      if (!m) return
      const start = 0.4 + i * 1.1
      const k = THREE.MathUtils.clamp((t - start) / 0.9, 0, 1)
      const e = 1 - Math.pow(1 - k, 3)
      const fade = t > T - 0.8 ? (T - t) / 0.8 : 1
      m.position.set(b.at[0] + (1 - e) * (i % 2 ? 1.2 : -1.2), b.at[1] + (1 - e) * 0.6, b.at[2] + (1 - e) * 0.8)
      m.rotation.y = (1 - e) * (i % 2 ? -0.8 : 0.8)
      ;(m.material as THREE.MeshBasicMaterial).opacity = e * fade * 0.95
    })
  })
  return (
    <group position={[station.pos[0] + 0.95, 1.4, station.pos[2] - 0.55]} rotation-y={-0.45}>
      {/* browser frame */}
      <mesh>
        <planeGeometry args={[1.3, 1.55]} />
        <meshBasicMaterial color="#1a1240" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(1.3, 1.55)]} />
        <lineBasicMaterial color={accent} toneMapped={false} />
      </lineSegments>
      {blocks.map((b, i) => (
        <mesh key={i} ref={(m) => m && (refs.current[i] = m)} position-z={0.02}>
          <planeGeometry args={[b.w, b.w / b.aspect]} />
          <meshBasicMaterial map={b.tex} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
      {/* projector beam from the floor */}
      <mesh position={[0, -0.95, 0]}>
        <coneGeometry args={[0.75, 0.6, 32, 1, true]} />
        <meshBasicMaterial color={accent} transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
    </group>
  )
}

/** DATABOT's corner: a rack of data cubes and a live holographic bar chart. */
function DataLab({ station }: { station: Station }) {
  const accent = robotById('data').accent
  const bars = useRef<THREE.Mesh[]>([])
  const from = station.walk!.from
  const to = station.walk!.to
  useFrame((s) => {
    const t = s.clock.elapsedTime
    bars.current.forEach((b, i) => {
      if (!b) return
      const h = 0.25 + (Math.sin(t * 0.9 + i * 1.3) * 0.5 + 0.5) * 0.75 + i * 0.05
      b.scale.y = h
      b.position.y = 0.25 + h / 2
    })
  })
  return (
    <>
      {/* cube rack */}
      <group position={[from[0] + 1.0, 0, from[2] - 0.6]} rotation-y={-0.5}>
        {[0, 1, 2].map((shelf) => (
          <group key={shelf} position-y={0.3 + shelf * 0.42}>
            <mesh>
              <boxGeometry args={[0.9, 0.025, 0.4]} />
              <meshStandardMaterial color="#c9d2ee" metalness={0.85} roughness={0.25} />
            </mesh>
            {[-0.28, 0, 0.28].map((x, i) => (
              <mesh key={x} position={[x, 0.14, 0]}>
                <boxGeometry args={[0.22, 0.22, 0.22]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={(shelf + i) % 2 ? accent : '#38e1ff'}
                  emissiveIntensity={1.2}
                  transparent
                  opacity={0.75}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>
        ))}
        {[-0.45, 0.45].map((x) => (
          <mesh key={x} position={[x, 0.65, 0]}>
            <boxGeometry args={[0.03, 1.3, 0.03]} />
            <meshStandardMaterial color="#c9d2ee" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}
      </group>
      {/* bar chart */}
      <group position={[to[0] + 0.8, 0, to[2] - 0.35]} rotation-y={-0.6}>
        <mesh position-y={0.12}>
          <cylinderGeometry args={[0.6, 0.65, 0.24, 6]} />
          <meshStandardMaterial color="#0f1840" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position-y={0.245} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.5, 0.53, 6]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} ref={(m) => m && (bars.current[i] = m)} position={[-0.32 + i * 0.16, 0.5, 0]}>
            <boxGeometry args={[0.1, 1, 0.1]} />
            <meshBasicMaterial color={i % 2 ? accent : '#38e1ff'} transparent opacity={0.7} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <FloatingCubes center={midpoint(from, to)} accent={accent} />
    </>
  )
}

function FloatingCubes({ center, accent }: { center: [number, number, number]; accent: string }) {
  const g = useRef<THREE.Group>(null!)
  useFrame((s) => {
    const t = s.clock.elapsedTime
    g.current.children.forEach((c, i) => {
      const a = t * 0.4 + (i / 5) * Math.PI * 2
      c.position.set(Math.cos(a) * 1.5, 1.9 + Math.sin(t + i) * 0.15, Math.sin(a) * 1.0)
      c.rotation.set(t * 0.6 + i, t * 0.8, 0)
    })
  })
  return (
    <group ref={g} position={[center[0], 0, center[2]]}>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshBasicMaterial color={i % 2 ? accent : '#38e1ff'} toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}

/** BOSSBOT's holo-globe marking Sujai's academic journey. */
function JourneyGlobe({ station }: { station: Station }) {
  const accent = robotById('boss').accent
  const globe = useRef<THREE.Group>(null!)
  useFrame((_, dt) => (globe.current.rotation.y += dt * 0.25))
  const pins = useMemo(
    () =>
      JOURNEY.map((j) => {
        const phi = ((90 - j.lat) * Math.PI) / 180
        const th = ((j.lon + 180) * Math.PI) / 180
        const r = 0.36
        return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th))
      }),
    [],
  )
  const arc = useMemo(() => {
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < pins.length - 1; i++) {
      const c = new THREE.QuadraticBezierCurve3(pins[i], pins[i].clone().add(pins[i + 1]).multiplyScalar(0.5).setLength(0.52), pins[i + 1])
      pts.push(...c.getPoints(20))
    }
    return pts
  }, [pins])
  return (
    <group position={[station.pos[0] + 0.95, 0, station.pos[2] - 1.45]}>
      <mesh position-y={0.42}>
        <cylinderGeometry args={[0.08, 0.2, 0.84, 24]} />
        <meshStandardMaterial color="#dfe6ff" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position-y={0.86} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.18, 0.22, 40]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <group ref={globe} position-y={1.32} rotation-x={0.25}>
        <mesh>
          <icosahedronGeometry args={[0.36, 3]} />
          <meshBasicMaterial color="#6b8cff" wireframe transparent opacity={0.28} toneMapped={false} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.345, 32, 24]} />
          <meshBasicMaterial color="#0b1640" transparent opacity={0.55} />
        </mesh>
        {pins.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.028, 12, 8]} />
            <meshBasicMaterial color={accent} toneMapped={false} />
          </mesh>
        ))}
        <Line points={arc} color={accent} lineWidth={1.6} toneMapped={false} />
      </group>
    </group>
  )
}

function midpoint(a: [number, number, number], b: [number, number, number]): [number, number, number] {
  return [(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2]
}

