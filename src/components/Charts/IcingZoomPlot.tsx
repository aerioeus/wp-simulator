import type { SimulationResults } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { results: SimulationResults }

export default function IcingZoomPlot({ results }: Props) {
  const x = Array.from({ length: 168 }, (_, i) => i)
  const shapes = results.icing.slice(0, 168).map((v, i) =>
    v ? { type: 'rect' as const, x0: i, x1: i + 1, y0: -15, y1: 15, fillcolor: 'rgba(255,0,0,0.3)', line: { width: 0 } } : null
  ).filter(Boolean)

  return <PlotlyChart data={[
    { x, y: results.t.slice(0, 168), name: 'Temp' },
    { x, y: results.tp.slice(0, 168), name: 'Taupunkt', line: { dash: 'dot' } }
  ]} layout={{ title: 'Januar Woche', shapes: shapes as any }} />
}
