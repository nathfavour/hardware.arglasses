import React from 'react'

function Frame() {
  return (
    <mesh position={[0, 0, -2]}>
      <boxGeometry args={[1.2, 0.08, 0.08]} />
      <meshStandardMaterial color="#222" />
    </mesh>
  )
}

export default Frame
