import type { AggregatedResults } from '../../simulation/types'

interface Props {
  agg: AggregatedResults
}

export default function AnnualResults({ agg }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-3">2. Jahressimulation (Realer Alltag)</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
        <div>
          <span className="text-gray-500">Effizienz (JAZ):</span>
          <span className="ml-2 font-bold text-blue-600 text-lg">{agg.jaz.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-gray-500">Stromverbrauch p.a.:</span>
          <span className="ml-2 font-bold">{Math.round(agg.sumEl)} kWh</span>
        </div>
        <div>
          <span className="text-gray-500">Heizstab-Anteil:</span>
          <span className="ml-2 font-bold">{agg.stabPct.toFixed(1)}%</span>
        </div>
        <div className="col-span-2 md:col-span-3">
          <div className="flex flex-wrap gap-4">
            <span className="text-gray-500">Alte Heizung: <span className="font-bold text-gray-700">{Math.round(agg.kostenAlt)} €</span></span>
            <span className="text-gray-500">Neu (WP): <span className="font-bold text-gray-700">{Math.round(agg.kostenWP)} €</span></span>
            <span className={`font-bold ${agg.ersparnis > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {agg.ersparnis > 0 ? `Ersparnis: ${Math.round(agg.ersparnis)} €/Jahr` : `Mehrkosten: ${Math.round(Math.abs(agg.ersparnis))} €/Jahr`}
            </span>
          </div>
        </div>
        <div>
          <span className="text-gray-500">Taktgefahr:</span>
          <span className="ml-2 font-bold">{agg.cyclingPct.toFixed(1)} %</span>
        </div>
        <div>
          <span className="text-gray-500">Abtau-Risiko (Icing):</span>
          <span className="ml-2 font-bold">{agg.icingHours} Stunden</span>
        </div>
        <div>
          <span className="text-gray-500">Ungedeckter Bedarf:</span>
          <span className="ml-2 font-bold">
            {agg.hoursDeficit > 0 ? `${agg.hoursDeficit}h (${Math.round(agg.deficitKwh)} kWh fehlen)` : 'Ausreichend'}
          </span>
        </div>
      </div>
    </div>
  )
}
