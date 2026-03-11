import type { MonthlyData } from '../simulation/types'

interface Props { monthly: MonthlyData[] }

export default function MonthlyTable({ monthly }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="px-4 py-2 text-left text-gray-600">Monat</th>
            <th className="px-4 py-2 text-right text-gray-600">Wärme (kWh)</th>
            <th className="px-4 py-2 text-right text-gray-600">Strom (kWh)</th>
            <th className="px-4 py-2 text-right text-gray-600">JAZ</th>
            <th className="px-4 py-2 text-right text-gray-600">Kosten (€)</th>
            <th className="px-4 py-2 text-right text-gray-600">Abtauungen (ca.)</th>
          </tr>
        </thead>
        <tbody>
          {monthly.map(m => (
            <tr key={m.month} className="border-b border-gray-100">
              <td className="px-4 py-2">{m.month}</td>
              <td className="px-4 py-2 text-right">{m.th}</td>
              <td className="px-4 py-2 text-right">{m.el}</td>
              <td className="px-4 py-2 text-right font-bold text-blue-600">{m.jaz > 0 ? m.jaz.toFixed(2) : '-'}</td>
              <td className="px-4 py-2 text-right">{m.cost} €</td>
              <td className="px-4 py-2 text-right text-red-500">{m.icing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
