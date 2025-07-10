import React from 'react'

function Wire({ angle }: { angle: number }) {
  const length = 0.12
  const x = Math.cos(angle) * 0.22
  const y = Math.sin(angle) * 0.22
  return (
    <mesh position={[x, y, 0]}>
      <cylinderGeometry args={[0.01, 0.01, length, 8]} />
      <meshStandardMaterial color="#444" />
    </mesh>
  )
}

export default Wire
