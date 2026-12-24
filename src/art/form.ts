import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three'

const { sin, cos, PI } = Math
const tau = PI * 2

// A closed, twisting spine with three overpasses. The cross section rotates
// independently, giving the metal a broad face and a narrow returning edge.
function spine(t: number) {
  return new Vector3(sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.27 * sin(3 * t))
}

function frame(t: number) {
  const p = spine(t)
  const tangent = spine(t + 0.001).sub(spine(t - 0.001)).normalize()
  const width = new Vector3(tangent.y, -tangent.x, 0).normalize()
  width.applyAxisAngle(tangent, t + 0.34 * sin(3 * t) + 0.48)
  const depth = tangent.clone().cross(width)
  return { p, width: width.multiplyScalar(1.105), depth: depth.multiplyScalar(0.53) }
}

function point({ p, width, depth }: ReturnType<typeof frame>, u: number) {
  return p.clone().addScaledVector(width, cos(u)).addScaledVector(depth, sin(u))
}

export const pose = [-0.21, 0.2, 0.54] as const
export const radius = 4.3

export function makeForm(compact: boolean) {
  const steps = compact ? 210 : 360
  const around = compact ? 56 : 88
  const index: number[] = [], position: number[] = [], normal: number[] = []
  const uv: number[] = [], side: number[] = [], shade: number[] = []
  const samples = Array.from({ length: 36 }, (_, i) => spine(tau * i / 36))
  for (let i = 0; i <= steps; i++) {
    const t = tau * i / steps
    const f = frame(t), next = frame(t + 0.002), prev = frame(t - 0.002)
    for (let j = 0; j <= around; j++) {
      const u = tau * j / around
      const v = point(f, u)
      const along = point(next, u).sub(point(prev, u))
      const across = point(f, u + 0.002).sub(point(f, u - 0.002)).normalize()
      const n = across.clone().cross(along).normalize()
      // Estimate occlusion from the other loops once, outside the render loop.
      let shadow = 0
      for (const s of samples) {
        const dx = s.x - v.x, dy = s.y - v.y, dz = s.z - v.z
        const d2 = dx * dx + dy * dy + dz * dz
        shadow += Math.max(0, dx * n.x + dy * n.y + dz * n.z) / (d2 * d2 + 0.3)
      }
      shade.push(Math.exp(-shadow * 1.05))
      position.push(v.x, v.y, v.z)
      normal.push(n.x, n.y, n.z)
      side.push(across.x, across.y, across.z)
      uv.push(i / steps, j / around)
      if (i && j) {
        const a = i * (around + 1) + j, b = a - around - 1
        index.push(b - 1, b, a, b - 1, a, a - 1)
      }
    }
  }
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(position, 3))
  geo.setAttribute('normal', new Float32BufferAttribute(normal, 3))
  geo.setAttribute('side', new Float32BufferAttribute(side, 3))
  geo.setAttribute('shade', new Float32BufferAttribute(shade, 1))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  return geo
}
