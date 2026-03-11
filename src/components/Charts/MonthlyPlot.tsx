import type { MonthlyData } from '../../simulation/types'
import PlotlyChart from './PlotlyChart'

interface Props { monthly: MonthlyData[] }

export default function MonthlyPlot({ monthly }: Props) {
  return <PlotlyChart data={[
    { x: monthly.map(m => m.month), y: monthly.map(m => m.th), name: 'Wärme', type: 'bar' },
    { x: monthly.map(m => m.month), y: monthly.map(m => m.el), name: 'Strom', type: 'bar' }
  ]} layout={{ title: 'Monate', barmode: 'group' }} />
}
