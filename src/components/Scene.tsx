import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { ShapeName, MaterialName } from '../store/editorStore'

type Props = {
  shape?: ShapeName
  material?: MaterialName
  color?: string
  scale?: number
  speed?: number
  light?: number
  interactive?: boolean
  compact?: boolean
}
function Sculpture({ shape = 'torus', material = 'holo', color = '#ff5cb8', scale = 1, speed = .7, light = 2.2 }: Props) {
  const mesh = useRef<THREE.Mesh>(null!)
  useFrame((state, delta) => {
    if (!mesh.current) return
    mesh.current.rotation.y += delta * speed * .25
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * .35) * .16
  })
  const geometry = useMemo(() => {
    switch (shape) {
      case 'sphere': return <sphereGeometry args={[1, 64, 64]} />
      case 'knot': return <torusKnotGeometry args={[.72, .24, 160, 24, 2, 3]} />
      case 'icosahedron': return <icosahedronGeometry args={[1, 1]} />
      case 'box': return <boxGeometry args={[1.5, 1.5, 1.5, 4, 4, 4]} />
      case 'octahedron': return <octahedronGeometry args={[1, 0]} />
      default: return <torusGeometry args={[.72, .28, 32, 120]} />
    }
  }, [shape])
  const mat = material === 'glass' || material === 'holo'
    ? <MeshDistortMaterial color={color} roughness={material === 'glass' ? .08 : .18} metalness={.72} distort={material === 'holo' ? .28 : .12} speed={1.8} />
    : <meshPhysicalMaterial color={color} roughness={material === 'matte' ? .8 : .22} metalness={material === 'metal' ? .95 : .35} clearcoat={material === 'glossy' ? 1 : .35} transparent={material === 'transparent'} opacity={material === 'transparent' ? .48 : 1} />
  return <Float speed={1.6} rotationIntensity={.25} floatIntensity={.5}>
    <mesh ref={mesh} scale={scale} castShadow receiveShadow>
      {geometry}{mat}
    </mesh>
  </Float>
}
export default function Scene(props: Props) {
  return <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} shadows>
    <ambientLight intensity={props.light ?? 2.1} />
    <directionalLight position={[3, 4, 3]} intensity={2.4} color="#fff2f8" castShadow />
    <pointLight position={[-3, -1, 2]} intensity={3} color="#7c3aed" />
    <pointLight position={[2, 1, -2]} intensity={2.5} color="#56c8ff" />
    <Sculpture {...props} />
    <Sparkles count={props.compact ? 28 : 70} scale={5} size={2.2} speed={.35} color="#ffffff" />
    <Environment preset="city" />
    {props.interactive !== false && <OrbitControls enablePan={false} minDistance={2.6} maxDistance={7} />}
  </Canvas>
}