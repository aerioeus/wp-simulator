export function interp(x: number, xp: number[], yp: number[]): number {
  if (x <= xp[0]) return yp[0]
  if (x >= xp[xp.length - 1]) return yp[yp.length - 1]
  let i = 0
  while (x > xp[i + 1]) i++
  return yp[i] + (x - xp[i]) * (yp[i + 1] - yp[i]) / (xp[i + 1] - xp[i])
}

export function calculateDewPoint(T: number, RH: number): number {
  const a = 17.62, b = 243.12, rhSafe = Math.max(RH, 0.1)
  const alpha = Math.log(rhSafe / 100.0) + (a * T) / (b + T)
  return (b * alpha) / (a - alpha)
}

export function gelu(x: number): number {
  const g = 0.5 * x * (1.0 + Math.tanh(0.79788 * (x + 0.044715 * Math.pow(x, 3))))
  return g > 0 ? Math.log(1.0 + g) : g
}

export function getCarnotCop(ta: number, tv: number): number {
  const dt = Math.max((tv + 273.15) - (ta + 273.15), 5.0)
  return (tv + 273.15) / dt
}

export function getMaxCop(tv: number): number {
  return Math.max(2.0, 8.0 - (tv - 35.0) * 0.15)
}

export function getFlatEta(tq: number, pts: number[][]): number {
  if (pts.length === 0) return 0.4
  if (tq <= pts[0][0]) return pts[0][1]
  if (tq >= pts[pts.length - 1][0]) return pts[pts.length - 1][1]
  for (let i = 0; i < pts.length - 1; i++) {
    if (tq >= pts[i][0] && tq <= pts[i + 1][0]) {
      const f = (tq - pts[i][0]) / (pts[i + 1][0] - pts[i][0])
      return pts[i][1] + f * (pts[i + 1][1] - pts[i][1])
    }
  }
  return 0.4
}

export function parseTextAreaPoints(text: string): number[][] {
  const points: number[][] = []
  text.split('\n').forEach(line => {
    const parts = line.split(',')
    if (parts.length >= 2) {
      const x = parseFloat(parts[0]), y = parseFloat(parts[1])
      if (!isNaN(x) && !isNaN(y)) points.push([x, y])
    }
  })
  return points.sort((a, b) => a[0] - b[0])
}

export function parseCopData(text: string): number[][] {
  const points: number[][] = []
  text.split('\n').forEach(line => {
    const parts = line.split(',')
    if (parts.length >= 3) {
      const tv = parseFloat(parts[0]), tq = parseFloat(parts[1]), cop = parseFloat(parts[2])
      if (!isNaN(tv) && !isNaN(tq) && !isNaN(cop)) points.push([tv, tq, cop])
    }
  })
  return points
}
