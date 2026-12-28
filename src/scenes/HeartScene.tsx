import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function heartGeometry() {
  const shape = new THREE.Shape()
  shape.moveTo(0, -1.42)
  shape.bezierCurveTo(-0.48, -1.1, -2.02, -0.34, -2.02, 0.72)
  shape.bezierCurveTo(-2.02, 1.66, -0.78, 1.83, 0, 0.92)
  shape.bezierCurveTo(0.78, 1.83, 2.02, 1.66, 2.02, 0.72)
  shape.bezierCurveTo(2.02, -0.34, 0.48, -1.1, 0, -1.42)
  return new THREE.ExtrudeGeometry(shape, { depth: 0.34, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.09, bevelThickness: 0.09, curveSegments: 36 })
}

function GlassHeart() {
  const mesh = useMemo(() => heartGeometry(), [])
  const reducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const heart = useRef<THREE.Group>(null)
  useFrame(({ pointer, clock }) => {
    if (!heart.current || reducedMotion) return
    heart.current.rotation.x += (pointer.y * 0.12 - heart.current.rotation.x) * 0.025
    heart.current.rotation.y += (pointer.x * 0.16 + Math.sin(clock.elapsedTime * 0.22) * 0.035 - heart.current.rotation.y) * 0.02
  })

  return (
    <group ref={heart} rotation={[0, 0, -0.12]} position={[0, 0, 0]} scale={0.76}>
      <Float enabled={!reducedMotion} speed={0.55} rotationIntensity={0.05} floatIntensity={0.12}>
        <mesh geometry={mesh} rotation={[0, 0, 0]}>
          <meshPhysicalMaterial color="#825568" metalness={0.36} roughness={0.22} clearcoat={1} clearcoatRoughness={0.12} transmission={0.08} thickness={0.5} emissive="#2b1023" emissiveIntensity={0.32}/>
        </mesh>
        <Line points={[[0, 0.38, 0.48], [-0.13, 0.12, 0.48], [0.1, -0.05, 0.48], [-0.06, -0.29, 0.48], [0, -0.82, 0.48]]} color="#f0cf9b" lineWidth={1.3} transparent opacity={0.94}/>
        <Line points={[[0.02, 0.1, 0.49], [0.55, 0.02, 0.49], [0.38, -0.23, 0.49], [0.77, -0.47, 0.49]]} color="#dcb780" lineWidth={0.85} transparent opacity={0.8}/>
        <Line points={[[-0.09, 0.15, 0.49], [-0.54, 0.29, 0.49], [-0.36, 0.51, 0.49], [-0.8, 0.7, 0.49]]} color="#e5c28e" lineWidth={0.8} transparent opacity={0.76}/>
        <Line points={[[0.09, -0.03, 0.5], [0.31, 0.32, 0.5], [0.18, 0.57, 0.5], [0.58, 0.81, 0.5]]} color="#efd19f" lineWidth={0.7} transparent opacity={0.72}/>
      </Float>
      <Sparkles count={70} scale={[5.3, 4.3, 2]} size={2.2} speed={reducedMotion ? 0 : 0.16} opacity={0.62} color="#e5c99c"/>
      <Sparkles count={26} scale={[3.2, 2.6, 1.2]} size={3.5} speed={reducedMotion ? 0 : 0.24} opacity={0.42} color="#c98ea0"/>
    </group>
  )
}

export default function HeartScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.4], fov: 34 }} dpr={[1, 1.45]} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} fallback={<div className="heart-fallback" aria-hidden="true"/>}>
      <ambientLight intensity={1.55} color="#d8cde0"/>
      <pointLight position={[-3, 3, 5]} intensity={45} color="#eed4b3"/>
      <pointLight position={[3, -2, 3]} intensity={27} color="#ad718b"/>
      <GlassHeart/>
    </Canvas>
  )
}
