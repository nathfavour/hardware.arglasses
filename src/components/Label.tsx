import React from 'react'
import { Html } from '@react-three/drei'

function Label({ text, position }: { text: string; position: [number, number, number] }) {
  return (
    <Html position={position} center style={{ color: '#fff', background: '#222a', padding: '2px 6px', borderRadius: 4, fontSize: 14 }}>
      {text}
    </Html>
  )
}

export default Label
