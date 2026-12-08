import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { RobotDef } from '../data/content'

export type Action = 'type' | 'think' | 'build' | 'carry' | 'wave'

interface Props {
  def: RobotDef
  action: Action
  position: [number, number, number]
  rotationY?: number
  scale?: number
  seated?: boolean
  /** DATABOT walks back and forth between two points */
  walk?: { from: [number, number, number]; to: [number, number, number] }
  hovered: boolean
  active: boolean
  showBubble: string | null
  onHover: (h: boolean) => void
  onSelect: () => void
  phase?: number
}

const damp = THREE.MathUtils.damp

export function Robot({
  def,
  action,
  position,
  rotationY = 0,
  scale = 1,
  seated,
  walk,
  hovered,
  active,
  showBubble,
  onHover,
  onSelect,
  phase = 0,
}: Props) {
  const root = useRef<THREE.Group>(null!)
  const body = useRef<THREE.Group>(null!)
  const head = useRef<THREE.Group>(null!)
  const eyes = useRef<THREE.Group>(null!)
  const happy = useRef<THREE.Group>(null!)
  const mouth = useRef<THREE.Mesh>(null!)
  const armL = useRef<THREE.Group>(null!)
  const armR = useRef<THREE.Group>(null!)
  const foreL = useRef<THREE.Group>(null!)
  const foreR = useRef<THREE.Group>(null!)
  const legL = useRef<THREE.Group>(null!)
  const legR = useRef<THREE.Group>(null!)
  const cube = useRef<THREE.Group>(null!)
  const antenna = useRef<THREE.Mesh>(null!)
  const chest = useRef<THREE.MeshStandardMaterial>(null!)
  const jump = useRef(0)

  const mats = useMemo(() => {
    const shell = new THREE.MeshPhysicalMaterial({
      color: '#f4f6ff',
      metalness: 0.25,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 0.4,
      sheenColor: new THREE.Color(def.accent),
    })
    const metal = new THREE.MeshStandardMaterial({ color: '#9aa6c8', metalness: 0.95, roughness: 0.25 })
    const dark = new THREE.MeshPhysicalMaterial({ color: '#04060f', metalness: 0.6, roughness: 0.08, clearcoat: 1 })
    const glow = new THREE.MeshBasicMaterial({ color: def.accent, toneMapped: false })
    const glowSoft = new THREE.MeshStandardMaterial({
      color: def.accent,
      emissive: def.accent,
      emissiveIntensity: 1.6,
      toneMapped: false,
    })
    return { shell, metal, dark, glow, glowSoft }
  }, [def.accent])

  const walkState = useMemo(
    () => ({ from: new THREE.Vector3(...(walk?.from ?? position)), to: new THREE.Vector3(...(walk?.to ?? position)) }),
    [walk, position],
  )
  const tmp = useMemo(() => new THREE.Vector3(), [])

  // position/rotation are set once, then owned by the animation loop
  useLayoutEffect(() => {
    root.current.position.set(...position)
    root.current.rotation.y = rotationY
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime + phase
    const p = state.pointer
    let walking = false
    let carrying = action === 'carry'

    // ── locomotion (DATABOT) ──
    if (walk && !active) {
      const T = 11
      const c = t % T
      let k = 0
      let dir = 1
      if (c < 4) { k = smooth(c / 4); walking = true; dir = 1 }
      else if (c < 5.5) { k = 1; carrying = c < 4.6 }
      else if (c < 9.5) { k = 1 - smooth((c - 5.5) / 4); walking = true; dir = -1; carrying = false }
      else { k = 0; carrying = c > 10.3 }
      tmp.lerpVectors(walkState.from, walkState.to, k)
      root.current.position.x = tmp.x
      root.current.position.z = tmp.z
      const heading = Math.atan2(walkState.to.x - walkState.from.x, walkState.to.z - walkState.from.z) + (dir < 0 ? Math.PI : 0)
      const target = walking ? heading : rotationY
      root.current.rotation.y = dampAngle(root.current.rotation.y, target, 5, dt)
    } else {
      // face the camera when someone is talking to us, otherwise return to post
      let target = rotationY
      if (active || hovered) {
        const cam = state.camera.position
        const wp = root.current.position
        target = Math.atan2(cam.x - wp.x, cam.z - wp.z)
        if (seated) target = rotationY + clampAngle(target - rotationY, 0.9)
      }
      root.current.rotation.y = dampAngle(root.current.rotation.y, target, 4, dt)
    }
    if (hovered || active) carrying = false
    if (cube.current) cube.current.visible = carrying

    // ── body bob, jump on select, hover squash ──
    jump.current = Math.max(0, jump.current - dt * 2.2)
    const j = Math.sin(jump.current * Math.PI) * 0.28
    const bob = walking ? Math.abs(Math.sin(t * 7)) * 0.04 : Math.sin(t * 2) * 0.015
    body.current.position.y = damp(body.current.position.y, bob + j, 20, dt)
    const s = hovered ? 1.05 : 1
    body.current.scale.setScalar(damp(body.current.scale.x, s, 10, dt))

    // ── legs ──
    if (seated) {
      legL.current.rotation.x = legR.current.rotation.x = -1.45
    } else {
      const sw = walking ? Math.sin(t * 7) * 0.55 : 0
      legL.current.rotation.x = damp(legL.current.rotation.x, sw, 12, dt)
      legR.current.rotation.x = damp(legR.current.rotation.x, -sw, 12, dt)
    }

    // ── arms per action ──
    let aL = { x: 0.1, z: -0.12, f: -0.25 }
    let aR = { x: 0.1, z: 0.12, f: -0.25 }
    if (hovered || active) {
      // friendly wave with the right arm whenever someone looks at us
      aR = { x: -0.2, z: 2.5, f: -0.6 + Math.sin(t * 9) * 0.45 }
      aL = { x: 0.05, z: -0.15, f: -0.3 }
    } else if (walking) {
      if (carrying) {
        aL = { x: -1.15, z: -0.12, f: -0.5 }
        aR = { x: -1.15, z: 0.12, f: -0.5 }
      } else {
        const sw = Math.sin(t * 7) * 0.5
        aL = { x: -sw, z: -0.12, f: -0.3 }
        aR = { x: sw, z: 0.12, f: -0.3 }
      }
    } else if (action === 'type') {
      aL = { x: -1.05 + Math.sin(t * 17) * 0.09, z: -0.25, f: -0.55 + Math.sin(t * 21) * 0.12 }
      aR = { x: -1.05 + Math.sin(t * 19 + 1.3) * 0.09, z: 0.25, f: -0.55 + Math.sin(t * 23 + 2) * 0.12 }
    } else if (action === 'think') {
      aR = { x: -2.05, z: 0.35, f: -1.7 } // hand on chin
      aL = { x: -1.3 + Math.sin(t * 1.4) * 0.35, z: -0.5 + Math.sin(t * 0.9) * 0.25, f: -0.3 }
    } else if (action === 'build') {
      aL = { x: -1.5 + Math.sin(t * 1.6) * 0.35, z: -0.35 + Math.cos(t * 1.6) * 0.2, f: -0.2 }
      aR = { x: -1.7 + Math.sin(t * 1.6 + 2) * 0.35, z: 0.35 + Math.cos(t * 1.3) * 0.2, f: -0.25 }
    } else if (action === 'carry' && carrying) {
      aL = { x: -1.15, z: -0.12, f: -0.5 }
      aR = { x: -1.15, z: 0.12, f: -0.5 }
    } else if (action === 'wave') {
      const c = t % 7
      if (c < 2.2) aR = { x: -0.2, z: 2.5, f: -0.6 + Math.sin(t * 9) * 0.45 }
      aL = { x: -0.9, z: -0.2, f: -0.9 } // holds tablet
    }
    const k = 9
    armL.current.rotation.x = damp(armL.current.rotation.x, aL.x, k, dt)
    armL.current.rotation.z = damp(armL.current.rotation.z, aL.z, k, dt)
    foreL.current.rotation.x = damp(foreL.current.rotation.x, aL.f, k, dt)
    armR.current.rotation.x = damp(armR.current.rotation.x, aR.x, k, dt)
    armR.current.rotation.z = damp(armR.current.rotation.z, aR.z, k, dt)
    foreR.current.rotation.x = damp(foreR.current.rotation.x, aR.f, k, dt)

    // ── head: look at pointer when engaged, otherwise at work ──
    let hy = 0
    let hx = 0
    let hz = 0
    if (hovered || active) {
      hy = p.x * 0.35
      hx = -p.y * 0.2
      hz = Math.sin(t * 1.5) * 0.06
    } else if (action === 'type') {
      hx = 0.18
      hy = Math.sin(t * 0.7) * 0.25
    } else if (action === 'think') {
      hz = Math.sin(t * 0.8) * 0.15
      hx = -0.25
      hy = Math.sin(t * 0.5) * 0.3
    } else if (action === 'build') {
      hx = -0.15
      hy = Math.sin(t * 0.8) * 0.35
    } else if (action === 'wave') {
      hy = Math.sin(t * 0.4) * 0.4
      hz = Math.sin(t * 1.1) * 0.05
    }
    head.current.rotation.y = damp(head.current.rotation.y, hy, 6, dt)
    head.current.rotation.x = damp(head.current.rotation.x, hx, 6, dt)
    head.current.rotation.z = damp(head.current.rotation.z, hz, 6, dt)

    // ── eyes: blink, track, happy squint ──
    const period = 3.2 + (phase % 1.7)
    const blink = t % period < 0.13 ? 0.08 : 1
    eyes.current.visible = !(hovered || active)
    happy.current.visible = hovered || active
    eyes.current.scale.y = damp(eyes.current.scale.y, blink, 30, dt)
    eyes.current.position.x = damp(eyes.current.position.x, p.x * 0.025, 6, dt)
    eyes.current.position.y = damp(eyes.current.position.y, p.y * 0.018, 6, dt)
    mouth.current.scale.x = active ? 0.6 + Math.abs(Math.sin(t * 13)) * 0.9 : damp(mouth.current.scale.x, hovered ? 1.5 : 1, 8, dt)

    // ── lights ──
    const pulse = 0.5 + Math.sin(t * 3) * 0.5
    chest.current.emissiveIntensity = (hovered || active ? 3 : 1.3) + pulse * 0.8
    antenna.current.scale.setScalar(1 + pulse * 0.25)
  })

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    onHover(true)
    document.body.style.cursor = 'pointer'
  }
  const out = () => {
    onHover(false)
    document.body.style.cursor = ''
  }
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    jump.current = 1
    onSelect()
  }

  const isBoss = def.id === 'boss'

  return (
    <group ref={root} scale={scale}>
      {/* generous invisible hit area */}
      <mesh position={[0, seated ? 1.1 : 0.85, 0]} onPointerOver={over} onPointerOut={out} onClick={click}>
        <cylinderGeometry args={[0.55, 0.55, 1.8, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </mesh>

      <group ref={body} position-y={seated ? 0.46 : 0}>
        {/* legs */}
        {[-1, 1].map((sd) => (
          <group key={sd} ref={sd < 0 ? legL : legR} position={[sd * 0.12, 0.38, 0]}>
            <mesh material={mats.metal} position-y={-0.12} castShadow>
              <capsuleGeometry args={[0.065, 0.14, 6, 12]} />
            </mesh>
            <RoundedBox args={[0.15, 0.08, 0.22]} radius={0.035} position={[0, -0.32, 0.03]} material={mats.shell} castShadow />
          </group>
        ))}

        {/* torso */}
        <mesh material={mats.shell} position-y={0.66} scale={[0.3, 0.34, 0.26]} castShadow>
          <sphereGeometry args={[1, 40, 32]} />
        </mesh>
        <mesh position={[0, 0.43, 0]} rotation-x={Math.PI / 2} material={mats.glowSoft}>
          <torusGeometry args={[0.22, 0.012, 8, 48]} />
        </mesh>
        <RoundedBox args={[0.2, 0.13, 0.03]} radius={0.03} position={[0, 0.7, 0.245]} rotation-x={-0.12}>
          <meshStandardMaterial ref={chest} color={def.accent} emissive={def.accent} emissiveIntensity={1.5} toneMapped={false} />
        </RoundedBox>
        <ChestGlyph id={def.id} />

        {/* role props attached to body */}
        {def.id === 'data' && (
          <RoundedBox args={[0.36, 0.34, 0.16]} radius={0.06} position={[0, 0.7, -0.27]} material={mats.shell}>
            <mesh position={[0, 0, -0.085]} material={mats.glow}>
              <planeGeometry args={[0.22, 0.035]} />
            </mesh>
          </RoundedBox>
        )}
        {isBoss && (
          <mesh position={[0, 0.58, 0.262]} rotation-x={-0.2} material={mats.glowSoft}>
            <boxGeometry args={[0.035, 0.16, 0.01]} />
          </mesh>
        )}

        {/* arms */}
        {[-1, 1].map((sd) => (
          <group key={sd} ref={sd < 0 ? armL : armR} position={[sd * 0.34, 0.84, 0]}>
            <mesh material={mats.metal}>
              <sphereGeometry args={[0.075, 20, 16]} />
            </mesh>
            <mesh material={mats.shell} position-y={-0.13} castShadow>
              <capsuleGeometry args={[0.055, 0.14, 6, 12]} />
            </mesh>
            <group ref={sd < 0 ? foreL : foreR} position-y={-0.25}>
              <mesh material={mats.metal}>
                <sphereGeometry args={[0.05, 16, 12]} />
              </mesh>
              <mesh material={mats.shell} position-y={-0.1} castShadow>
                <capsuleGeometry args={[0.05, 0.1, 6, 12]} />
              </mesh>
              <mesh material={mats.shell} position-y={-0.22}>
                <sphereGeometry args={[0.068, 20, 16]} />
              </mesh>
              {def.id === 'design' && sd > 0 && (
                <mesh position={[0, -0.3, 0.04]} rotation-x={0.4} material={mats.glow}>
                  <cylinderGeometry args={[0.012, 0.006, 0.2, 8]} />
                </mesh>
              )}
              {isBoss && sd < 0 && (
                <group position={[0.02, -0.28, 0.06]} rotation={[-0.6, 0.3, 0]}>
                  <RoundedBox args={[0.24, 0.17, 0.015]} radius={0.01} material={mats.dark} />
                  <mesh position-z={0.009} material={mats.glow}>
                    <planeGeometry args={[0.2, 0.13]} />
                  </mesh>
                </group>
              )}
            </group>
          </group>
        ))}

        {/* carried data cube */}
        {def.id === 'data' && (
          <group ref={cube} position={[0, 0.72, 0.42]}>
            <mesh>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
              <meshPhysicalMaterial color={def.accent} transparent opacity={0.35} roughness={0.1} transmission={0.2} />
            </mesh>
            <mesh material={mats.glow} scale={0.45}>
              <boxGeometry args={[0.24, 0.24, 0.24]} />
            </mesh>
          </group>
        )}

        {/* neck + head */}
        <mesh material={mats.metal} position-y={1.0}>
          <cylinderGeometry args={[0.07, 0.08, 0.08, 16]} />
        </mesh>
        <group ref={head} position-y={1.04}>
          <RoundedBox args={[0.68, 0.52, 0.54]} radius={0.18} smoothness={5} position-y={0.26} material={mats.shell} castShadow />
          <RoundedBox args={[0.56, 0.34, 0.08]} radius={0.12} smoothness={4} position={[0, 0.25, 0.24]} material={mats.dark} />
          {/* eyes */}
          <group position={[0, 0.27, 0.286]}>
            <group ref={eyes}>
              {[-1, 1].map((sd) => (
                <group key={sd} position-x={sd * 0.12}>
                  <mesh material={mats.glow} scale={[1, 1.3, 1]}>
                    <circleGeometry args={[0.055, 32]} />
                  </mesh>
                  <mesh position={[0.018, 0.03, 0.001]}>
                    <circleGeometry args={[0.014, 16]} />
                    <meshBasicMaterial color="#ffffff" toneMapped={false} />
                  </mesh>
                </group>
              ))}
            </group>
            <group ref={happy} visible={false}>
              {[-1, 1].map((sd) => (
                <mesh key={sd} position={[sd * 0.12, -0.015, 0]} material={mats.glow}>
                  <torusGeometry args={[0.05, 0.016, 8, 24, Math.PI]} />
                </mesh>
              ))}
            </group>
          </group>
          <mesh ref={mouth} position={[0, 0.14, 0.286]} material={mats.glow}>
            <planeGeometry args={[0.07, 0.014]} />
          </mesh>
          {/* ear pods */}
          {[-1, 1].map((sd) => (
            <group key={sd} position={[sd * 0.35, 0.26, 0]} rotation-z={Math.PI / 2}>
              <mesh material={mats.metal}>
                <cylinderGeometry args={[0.09, 0.09, 0.06, 24]} />
              </mesh>
              <mesh position-y={sd * 0.032} rotation-x={Math.PI / 2} material={mats.glow}>
                <torusGeometry args={[0.06, 0.01, 8, 32]} />
              </mesh>
            </group>
          ))}
          {/* antenna (BRAINBOT gets a glass dome instead) */}
          {def.id !== 'brain' ? (
            <group position={[def.id === 'design' ? 0.12 : 0, 0.52, 0]} rotation-z={def.id === 'design' ? -0.35 : 0}>
              <mesh material={mats.metal} position-y={0.06}>
                <cylinderGeometry args={[0.012, 0.016, isBoss ? 0.18 : 0.12, 8]} />
              </mesh>
              <mesh ref={antenna} position-y={isBoss ? 0.17 : 0.14} material={mats.glow}>
                <sphereGeometry args={[0.036, 16, 12]} />
              </mesh>
            </group>
          ) : (
            <group position-y={0.5}>
              <mesh>
                <sphereGeometry args={[0.18, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <meshPhysicalMaterial color="#c4b5fd" transparent opacity={0.25} roughness={0} metalness={0.1} clearcoat={1} />
              </mesh>
              <mesh ref={antenna} position-y={0.07} material={mats.glow}>
                <icosahedronGeometry args={[0.06, 1]} />
              </mesh>
            </group>
          )}
          {/* CODEBOT headphones */}
          {def.id === 'code' && (
            <>
              <mesh position-y={0.26} material={mats.metal}>
                <torusGeometry args={[0.37, 0.022, 10, 40, Math.PI]} />
              </mesh>
              <mesh position={[-0.33, 0.14, 0.16]} rotation={[0.3, 0.8, 0.7]} material={mats.metal}>
                <cylinderGeometry args={[0.008, 0.008, 0.26, 6]} />
              </mesh>
            </>
          )}
          {/* DESIGNBOT second antenna */}
          {def.id === 'design' && (
            <group position={[-0.14, 0.5, 0]} rotation-z={0.35}>
              <mesh material={mats.metal} position-y={0.05}>
                <cylinderGeometry args={[0.01, 0.014, 0.1, 8]} />
              </mesh>
              <mesh position-y={0.11} material={mats.glow}>
                <octahedronGeometry args={[0.03]} />
              </mesh>
            </group>
          )}
          {/* BOSSBOT headset mic */}
          {isBoss && (
            <mesh position={[0.3, 0.12, 0.2]} rotation={[0.2, -0.8, -0.6]} material={mats.metal}>
              <cylinderGeometry args={[0.008, 0.008, 0.24, 6]} />
            </mesh>
          )}
        </group>
      </group>

      {/* floor glow */}
      <mesh rotation-x={-Math.PI / 2} position-y={0.012}>
        <circleGeometry args={[0.55, 40]} />
        <meshBasicMaterial color={def.accent} transparent opacity={hovered || active ? 0.22 : 0.08} toneMapped={false} depthWrite={false} />
      </mesh>

      {showBubble && (
        <Html position={[0, seated ? 2.35 : 1.95, 0]} center distanceFactor={7} zIndexRange={[20, 0]} pointerEvents="none">
          <div className="speech" style={{ ['--accent' as string]: def.accent }}>
            <b>{def.name}</b>
            <span>{showBubble}</span>
          </div>
        </Html>
      )}
    </group>
  )
}

function ChestGlyph({ id }: { id: RobotDef['id'] }) {
  // tiny dark glyph on the chest light so each robot reads differently up close
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#06101f' }), [])
  const z = 0.262
  switch (id) {
    case 'code':
      return (
        <group position={[0, 0.7, z]} rotation-x={-0.12}>
          <mesh material={m} position-x={-0.04} rotation-z={0.6}><planeGeometry args={[0.012, 0.05]} /></mesh>
          <mesh material={m} position-x={0.04} rotation-z={-0.6}><planeGeometry args={[0.012, 0.05]} /></mesh>
        </group>
      )
    case 'brain':
      return (
        <group position={[0, 0.7, z]} rotation-x={-0.12}>
          {[-0.04, 0, 0.04].map((x, i) => (
            <mesh key={x} material={m} position={[x, i === 1 ? 0.02 : -0.01, 0]}><circleGeometry args={[0.012, 12]} /></mesh>
          ))}
        </group>
      )
    case 'data':
      return (
        <group position={[0, 0.69, z]} rotation-x={-0.12}>
          {[0.02, 0.035, 0.05].map((h, i) => (
            <mesh key={i} material={m} position={[-0.035 + i * 0.035, h / 2 - 0.025, 0]}><planeGeometry args={[0.018, h]} /></mesh>
          ))}
        </group>
      )
    case 'design':
      return (
        <group position={[0, 0.7, z]} rotation-x={-0.12}>
          <mesh material={m} rotation-z={0.785}><planeGeometry args={[0.04, 0.04]} /></mesh>
        </group>
      )
    default:
      return (
        <group position={[0, 0.7, z]} rotation-x={-0.12}>
          <mesh material={m}><circleGeometry args={[0.026, 5]} /></mesh>
        </group>
      )
  }
}

const smooth = (x: number) => x * x * (3 - 2 * x)
function dampAngle(a: number, b: number, l: number, dt: number) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI
  if (d < -Math.PI) d += Math.PI * 2
  return a + d * (1 - Math.exp(-l * dt))
}
function clampAngle(d: number, m: number) {
  let x = ((d + Math.PI) % (Math.PI * 2)) - Math.PI
  if (x < -Math.PI) x += Math.PI * 2
  return Math.max(-m, Math.min(m, x))
}
