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
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <h1 className="text-xl font-bold text-gray-800 mb-3">Wärmepumpe Simulator &amp; JAZ Rechner</h1>

      <div className="flex flex-wrap items-center gap-3">
        <div>
          <label className="block text-xs text-gray-500 mb-0.5">Standort</label>
          <select
            value={selectedLocation}
            onChange={e => onLocationChange(e.target.value)}
            className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {LOCATION_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {showYearSelector && (
          <div>
            <label className="block text-xs text-gray-500 mb-0.5">Jahr</label>
            <select
              value={selectedYear}
              onChange={e => onYearChange(e.target.value)}
              className="px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">Alle (Durchschnitt)</option>
              {availableYears.map(y => (
                <option key={y} value={String(y)}>{y}</option>
              ))}
            </select>
          </div>
        )}

        <div className="flex items-end gap-2">
          <input ref={fileRef} type="file" accept=".csv" onChange={handleFile} className="hidden" />
          <button
            onClick={() => fileRef.current?.click()}
            className="px-3 py-1 text-sm bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
          >
            CSV
          </button>
          <button
            onClick={onCalculate}
            className="px-4 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
          >
            BERECHNEN
          </button>
        </div>

        <div className="ml-auto text-right">
          <div className={`font-bold text-sm ${statusColor}`}>{statusText}</div>
          <div className="text-xs text-gray-500">{statusSub}</div>
        </div>
      </div>
    </div>
  )
}
