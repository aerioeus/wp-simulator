import { useState } from 'react'

interface Tab {
  id: string
  label: string
  content: React.ReactNode
}

interface Props {
  tabs: Tab[]
}

export default function TabContainer({ tabs }: Props) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '')

  return (
    <div className="bg-white rounded-lg shadow-sm p-5 mb-4">
      <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span className="text-blue-400">&#x1F4C8;</span> 3. Detail-Auswertungen
      </h2>
      <div className="flex flex-wrap gap-1 border-b border-gray-200 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); window.dispatchEvent(new Event('resize')) }}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map(tab => (
        <div key={tab.id} className={activeTab === tab.id ? '' : 'hidden'}>
          {tab.content}
        </div>
      ))}
    </div>
  )
}
