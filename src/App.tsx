import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useRef } from 'react'
import Glasses from './components/Glasses'
import useExportGLTF from './hooks/useExportGLTF'
import useCreateAnimation from './hooks/useCreateAnimation'

function App() {
  const glassesRef = useRef<THREE.Group>(null)
  const exportGLTF = useExportGLTF()
  const createAnimation = useCreateAnimation()

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <button style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }} onClick={() => exportGLTF(glassesRef.current)}>
        Export Glasses (.gltf)
      </button>
      <button style={{ position: 'absolute', top: 60, left: 20, zIndex: 10 }} onClick={() => createAnimation(glassesRef.current)}>
        Export Animation (.webm)
      </button>
      <Canvas camera={{ position: [0, 0, 0], fov: 75 }}>
        <ambientLight />
        <pointLight position={[5, 5, 5]} />
        <Glasses ref={glassesRef} />
        <OrbitControls target={[0, 0, -2]} enablePan={false} minDistance={0.5} maxDistance={3} />
      </Canvas>
    </div>
  )
}

export default App
