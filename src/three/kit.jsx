import { Environment, Lightformer, RoundedBox } from '@react-three/drei'

export const C = { midnight: '#0B1D36', navy: '#16407A', electric: '#2563EB', cyan: '#06B6D4', bright: '#4FD8EC', ice: '#E3EDFB' }

/** Studio lighting made from simple panels, so there is no HDR file to download. */
export function Studio() {
  return <>
    <ambientLight intensity={0.7} />
    <directionalLight position={[4, 6, 5]} intensity={2.2} />
    <pointLight position={[-4, -1, 3]} intensity={14} color={C.cyan} />
    <Environment resolution={128} frames={1}>
      <Lightformer intensity={3} position={[0, 4, 3]} scale={[6, 2, 1]} />
      <Lightformer intensity={2.2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} color="#9CC3FF" />
      <Lightformer intensity={1.6} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} color="#8BE9F7" />
    </Environment>
  </>
}

const tones = {
  navy: { color: C.navy, metalness: 0.35, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 },
  midnight: { color: C.midnight, metalness: 0.4, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 },
  electric: { color: C.electric, metalness: 0.15, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.1 },
  cyan: { color: C.cyan, metalness: 0.1, roughness: 0.3, emissive: C.cyan, emissiveIntensity: 0.35, clearcoat: 0.6 },
  ice: { color: C.ice, metalness: 0.05, roughness: 0.35, clearcoat: 0.8 },
}
export const Mat = ({ tone = 'navy', ...rest }) => <meshPhysicalMaterial {...tones[tone]} {...rest} />

export function Block({ size = [1, 1, 1], radius = 0.08, tone, children, ...rest }) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.001)
  return <RoundedBox args={size} radius={r} smoothness={4} {...rest}><Mat tone={tone} />{children}</RoundedBox>
}
