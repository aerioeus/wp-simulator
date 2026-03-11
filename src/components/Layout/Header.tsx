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
    <div className="mb-1">
      <div className="mb-2">
        <select
          value={selectedLocation}
          onChange={e => onLocationChange(e.target.value)}
          className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {LOCATION_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {showYearSelector && (
        <div className="mb-2">
          <select
            value={selectedYear}
            onChange={e => onYearChange(e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">Alle (Durchschnitt)</option>
            {availableYears.map(y => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
        </div>
      )}

      <div className="flex gap-1 mb-2">
        <input ref={fileRef} type="file" accept=".csv" onChange={handleFile} className="hidden" />
        <button
          onClick={() => fileRef.current?.click()}
          className="flex-1 px-2 py-1 text-xs bg-gray-100 border border-gray-300 rounded hover:bg-gray-200"
        >
          CSV
        </button>
        <button
          onClick={onCalculate}
          className="flex-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
        >
          BERECHNEN
        </button>
      </div>

      <div className="text-center mb-1">
        <div className={`font-bold text-xs ${statusColor}`}>{statusText}</div>
        <div className="text-[10px] text-gray-400">{statusSub}</div>
      </div>
    </div>
  )
}
