import { useRef } from 'react'
import { LOCATION_OPTIONS } from '../../simulation/presets'

interface Props {
  selectedLocation: string
  onLocationChange: (location: string) => void
  onCsvUpload: (csvText: string) => void
  onCalculate: () => void
  statusText: string
  statusSub: string
  statusColor: string
  selectedYear: string
  onYearChange: (year: string) => void
  availableYears: number[]
  showYearSelector: boolean
}

export default function Header({
  selectedLocation, onLocationChange, onCsvUpload, onCalculate,
  statusText, statusSub, statusColor,
  selectedYear, onYearChange, availableYears, showYearSelector
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (evt) => {
      if (evt.target?.result) onCsvUpload(evt.target.result as string)
    }
    reader.readAsText(file)
  }

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-4 sticky top-0 z-50">
      {/* Left: Title */}
      <div className="flex items-baseline gap-2 mr-auto">
        <h1 className="text-lg font-bold text-blue-600">WP Simulator</h1>
        <span className="text-xs text-gray-400">Jahresarbeitszahl & Taktung</span>
      </div>

      {/* Center-Right: Location & Year */}
      <div className="flex items-center gap-3">
        <label className="text-xs text-gray-500">Standort:</label>
        <select
          value={selectedLocation}
          onChange={e => onLocationChange(e.target.value)}
          className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {LOCATION_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        {showYearSelector && (
          <>
            <label className="text-xs text-gray-500">Jahr:</label>
            <select
              value={selectedYear}
              onChange={e => onYearChange(e.target.value)}
              className="px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">Alle (Durchschnitt)</option>
              {availableYears.map(y => (
                <option key={y} value={String(y)}>{y}</option>
              ))}
            </select>
          </>
        )}
      </div>

      {/* Right: Status, CSV, BERECHNEN */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className={`font-bold text-xs ${statusColor}`}>Preset:</div>
          <div className={`font-bold text-xs ${statusColor}`}>{statusText}</div>
          <div className="text-[10px] text-gray-400">{statusSub}</div>
        </div>

        <input ref={fileRef} type="file" accept=".csv" onChange={handleFile} className="hidden" />
        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 rounded"
          title="CSV-Datei hochladen"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          CSV
        </button>

        <button
          onClick={onCalculate}
          className="px-5 py-2 text-sm bg-red-600 text-white rounded font-bold hover:bg-red-700 whitespace-nowrap"
        >
          BERECHNEN
        </button>
      </div>
    </header>
  )
}
