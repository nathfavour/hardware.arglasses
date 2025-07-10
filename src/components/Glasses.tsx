import React, { forwardRef } from 'react'
import Frame from './Frame'
import Lens from './Lens'
import Handle from './Handle'
import Microphone from './Microphone'
import Label from './Label'

const Glasses = forwardRef<THREE.Group, {}>(function Glasses(_, ref) {
  return (
    <group ref={ref}>
      <Frame />
      <Lens side="left" />
      <Lens side="right" />
      <Handle side="left" />
      <Handle side="right" />
      <Microphone side="left" />
      <Microphone side="right" />
      {/* Labels for each part */}
      <Label text="Frame" position={[0, 0.2, -2]} />
      <Label text="Left Lens" position={[-0.3, 0, -2]} />
      <Label text="Right Lens" position={[0.3, 0, -2]} />
      <Label text="Left Handle" position={[-0.7, 0, -2.5]} />
      <Label text="Right Handle" position={[0.7, 0, -2.5]} />
      <Label text="Left Microphone" position={[-0.8, -0.1, -2.7]} />
      <Label text="Right Microphone" position={[0.8, -0.1, -2.7]} />
    </group>
  )
})

export default Glasses
