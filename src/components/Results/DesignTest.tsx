import type { AggregatedResults } from '../../simulation/types'

interface Props {
  agg: AggregatedResults
  nat: number
  children: React.ReactNode // DesignPlot chart
}

export default function DesignTest({ agg, nat, children }: Props) {
  const wpColor = agg.pMaxNat >= agg.loadAtNat
    ? 'text-green-600'
    : agg.pMaxNat + 6 >= agg.loadAtNat
      ? 'text-orange-500'
      : 'text-red-600'

  return (
    <div className="bg-white rounded-lg shadow-sm p-5 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
        <span className="text-blue-400">&#x2744;</span> 1. Der Härtetest (Theoretische Auslegung)
      </h2>
      <p className="text-sm text-gray-600 mb-4">
        Hier prüfen wir den <strong>Worst-Case</strong>: Schafft die Wärmepumpe es, dein Haus am kältesten zu erwartenden Tag (der Norm-Außentemperatur, hier <strong>{nat} °C</strong>) warm zu halten?
      </p>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Left: Info Cards */}
        <div className="lg:w-[280px] space-y-4 flex-shrink-0">
          {/* Heizlast & WP Power */}
          <div className="border border-green-200 rounded-lg p-4 bg-green-50/30">
            <div className="mb-3">
              <div className="text-xs text-gray-500 mb-0.5">Heizlast Haus (@NAT):</div>
              <div className="text-2xl font-black text-gray-800">{agg.loadAtNat.toFixed(1)} kW</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-0.5">Max. Leistung WP (@NAT):</div>
              <div className={`text-lg font-bold ${wpColor}`}>{agg.pMaxNat.toFixed(1)} kW</div>
            </div>
          </div>

          {/* Bivalenzpunkt */}
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Bivalenzpunkt</div>
            <div className="text-xs text-gray-500 mb-0.5">Heizstab-Einsatz nötig ab:</div>
            <div className="text-3xl font-black text-blue-600">{agg.bivalenzText}</div>
            <p className="text-[11px] text-gray-400 mt-2 leading-snug">
              Wird es draußen kälter als dieser Wert, reicht die WP allein nicht mehr und der Heizstab schaltet sich zu.
            </p>
          </div>
        </div>

        {/* Right: Chart */}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-700 italic mb-1">Leistung vs. Heizlast</div>
          {children}
          <p className="text-[10px] text-gray-400 mt-1 leading-snug">
            Die lila Linie ist die benötigte Heizlast. Die rote Linie zeigt die maximale Kraft der Wärmepumpe. Kreuzen sie sich, braucht die WP ab dort Hilfe.
          </p>
        </div>
      </div>
    </div>
  )
}
