'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type Drop = { x: number; y: number; z: number; speed: number }

const TOP = 7
const BOTTOM = -7

function makeDrops(count: number): Drop[] {
  const r = THREE.MathUtils.randFloat
  return Array.from({ length: count }, () => ({ x: r(-11, 11), y: r(BOTTOM, TOP), z: r(-9, 2.5), speed: r(3.5, 8) }))
}

/** Instanced streaks falling forever; one draw call however many there are. */
function Drizzle({ count, color, opacity }: { count: number; color: string; opacity: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const drops = useMemo(() => makeDrops(count), [count])
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((_, delta) => {
    const m = mesh.current
    if (!m) return
    const dt = Math.min(delta, 0.05)
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i]
      d.y -= d.speed * dt
      if (d.y < BOTTOM) d.y = TOP
      dummy.position.set(d.x, d.y, d.z)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    }
    m.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <boxGeometry args={[0.014, 0.5, 0.014]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </instancedMesh>
  )
}

/** The camera leans gently towards the cursor. */
function CameraLean({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  useFrame(({ camera }) => {
    camera.position.x += (pointer.current.x * 0.9 - camera.position.x) * 0.035
    camera.position.y += (pointer.current.y * 0.5 - camera.position.y) * 0.035
    camera.lookAt(0, 0, 0)
  })
  return null
}

/**
 * The hero's 3D background: Galician drizzle ("orballo") with a few orange drops.
 * It only renders while the hero is on screen, and not at all with reduced motion.
 */
export default function HeroRain() {
  const host = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)
  const [enabled, setEnabled] = useState(false)
  const [small, setSmall] = useState(false)

  useEffect(() => {
    setEnabled(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setSmall(window.matchMedia('(max-width: 640px)').matches)
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove)
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (host.current) io.observe(host.current)
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  return (
    <div className="mh-rain" ref={host} aria-hidden="true">
      {enabled && (
        <Canvas
          frameloop={visible ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 50 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        >
          <fog attach="fog" args={['#000000', 5, 15]} />
          <CameraLean pointer={pointer} />
          <Drizzle count={small ? 160 : 420} color="#f5f5f7" opacity={0.32} />
          <Drizzle count={small ? 14 : 36} color="#ff7a1a" opacity={0.75} />
        </Canvas>
      )}
    </div>
  )
}
