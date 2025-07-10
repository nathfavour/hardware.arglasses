import React from 'react'
import { type HandleProps } from '../types/glasses'

function Handle({ side }: HandleProps) {
  const x = side === 'left' ? -0.7 : 0.7
  return (
    <mesh position={[x, 0, -2.5]} rotation={[0, 0, side === 'left' ? 0.1 : -0.1]}>
      <boxGeometry args={[0.5, 0.06, 0.06]} />
      <meshStandardMaterial color="#222" />
    </mesh>
  )
}

export default Handle
