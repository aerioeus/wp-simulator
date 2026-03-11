import { useState } from 'react'

interface InputFieldProps {
  label: string
  value: number | string
  onChange: (value: number | string) => void
  type?: 'number' | 'text'
  tooltip?: string
  min?: number
  max?: number
  step?: number
}

export default function InputField({ label, value, onChange, type = 'number', tooltip, min, max, step }: InputFieldProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div className="mb-2">
      <label className="block text-xs text-gray-600 mb-0.5 flex items-center gap-1">
        {label}
        {tooltip && (
          <span
            className="relative inline-flex items-center justify-center w-4 h-4 text-[10px] bg-gray-200 text-gray-600 rounded-full cursor-help"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            ?
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-[220px] bg-gray-800 text-white text-[11px] leading-snug p-2 rounded shadow-lg z-50">
                {tooltip}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-800" />
              </div>
            )}
          </span>
        )}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
        min={min}
        max={max}
        step={step}
        className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
  )
}
