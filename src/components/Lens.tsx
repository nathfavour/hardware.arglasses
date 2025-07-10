import Wire from './Wire'
import type { LensProps } from '../types/glasses'

function Lens({ side }: LensProps) {
  const x = side === 'left' ? -0.3 : 0.3
  return (
    <group position={[x, 0, -2]}>
      <mesh>
        <circleGeometry args={[0.22, 32]} />
        <meshStandardMaterial color="#88e" transparent opacity={0.5} />
      </mesh>
      {/* Mini wirelike projections */}
      <Wire angle={0} />
      <Wire angle={Math.PI / 2} />
      <Wire angle={Math.PI} />
      <Wire angle={-Math.PI / 2} />
    </group>
  )
}

export default Lens
