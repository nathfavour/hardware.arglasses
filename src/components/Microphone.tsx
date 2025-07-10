import React from 'react'
import type { MicrophoneProps } from '../types/glasses'

function Microphone({ side }: MicrophoneProps) {
  const x = side === 'left' ? -0.8 : 0.8
  return (
    <mesh position={[x, -0.1, -2.7]}>
      <sphereGeometry args={[0.03, 16, 16]} />
      <meshStandardMaterial color="#333" />
    </mesh>
  )
}

export default Microphone
