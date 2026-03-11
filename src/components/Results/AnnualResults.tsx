import type { AggregatedResults } from '../../simulation/types'

interface Props {
  agg: AggregatedResults
}

export default function AnnualResults({ agg }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-5 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className="text-blue-400">&#x1F4C5;</span> 2. Jahressimulation (Realer Alltag)
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Hier simulieren wir jede der 8760 Stunden des Jahres. Das zeigt, wie effizient die Anlage bei normalem Wetter arbeitet, wie oft sie taktet und ob sie vereist.
      </p>

      {/* Top row: JAZ, Stromverbrauch, Finanzen */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        {/* JAZ */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Effizienz (JAZ)</div>
          <div className="text-3xl font-black text-gray-800">{agg.jaz.toFixed(3)}</div>
          <p className="text-[11px] text-gray-400 mt-1">Verhältnis von gewonnener Wärme zu eingesetztem Strom.</p>
        </div>

        {/* Stromverbrauch */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Stromverbrauch P.A.</div>
          <div className="text-3xl font-black text-gray-800">
            {Math.round(agg.sumEl)} <span className="text-base font-normal text-gray-500">kWh</span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[11px] text-gray-400">Heizstab-Anteil:</span>
            <span className={`text-xs font-bold ${agg.stabPct > 5 ? 'text-red-500' : 'text-green-500'}`}>
              {agg.stabPct.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Finanzen */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Finanzen (Ersparnis)</div>
          <div className={`text-lg font-bold mb-1 ${agg.ersparnis > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {agg.ersparnis > 0 ? `Ersparnis: ${Math.round(agg.ersparnis)} €/Jahr` : `Mehrkosten: ${Math.round(Math.abs(agg.ersparnis))} €/Jahr`}
          </div>
          <div className="flex justify-between text-[11px] text-gray-500">
            <span>Alte Heizung:</span>
            <span className="font-medium">{Math.round(agg.kostenAlt)} €</span>
          </div>
          <div className="flex justify-between text-[11px] text-gray-500">
            <span>Neu (WP):</span>
            <span className="font-medium text-blue-600">{Math.round(agg.kostenWP)} €</span>
          </div>
        </div>
      </div>

      {/* Bottom row: Taktgefahr, Icing, Ungedeckter Bedarf */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Taktgefahr */}
        <div className="border border-gray-200 rounded-lg p-4 border-l-4 border-l-orange-400">
          <div className="text-[10px] font-bold text-orange-500 uppercase tracking-wider mb-1 flex items-center gap-1">
            <span>&#x26A0;</span> Taktgefahr
          </div>
          <div className="text-2xl font-black text-gray-800">{agg.cyclingPct.toFixed(1)} %</div>
          <p className="text-[11px] text-gray-400 mt-1">% der aktiven Heizzeit, in der die Anlage unter ihrer Minimalleistung arbeiten muss.</p>
        </div>

        {/* Abtau-Risiko */}
        <div className="border border-gray-200 rounded-lg p-4 border-l-4 border-l-blue-400">
          <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-1 flex items-center gap-1">
            <span>&#x2744;</span> Abtau-Risiko (Icing)
          </div>
          <div className="text-2xl font-black text-gray-800">
            {agg.icingHours} <span className="text-base font-normal text-gray-500">Stunden</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Kritische Wetterbedingungen (um 0°C & feucht), bei denen die WP oft abtauen muss.</p>
        </div>

        {/* Ungedeckter Bedarf */}
        <div className="border border-gray-200 rounded-lg p-4 border-l-4 border-l-red-400">
          <div className="text-[10px] font-bold text-red-500 uppercase tracking-wider mb-1 flex items-center gap-1">
            <span>&#x26A0;</span> Ungedeckter Bedarf
          </div>
          <div className="text-2xl font-black text-gray-800">
            {agg.hoursDeficit > 0 ? `${agg.hoursDeficit}h` : 'Ausreichend'}
          </div>
          <p className="text-[11px] text-gray-400 mt-1">
            {agg.hoursDeficit > 0
              ? `${Math.round(agg.deficitKwh)} kWh fehlen in Extremsituationen.`
              : 'Extremsituationen, in denen weder WP noch Heizstab das Haus warmhalten könnten.'}
          </p>
        </div>
      </div>
    </div>
  )
}
