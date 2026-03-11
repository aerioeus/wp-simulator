interface SectionCardProps {
  title: string
  children: React.ReactNode
  variant?: 'plain' | 'bordered' | 'blue' | 'red'
}

export default function SectionCard({ title, children, variant = 'plain' }: SectionCardProps) {
  if (variant === 'blue') {
    return (
      <div className="mb-5 border border-blue-200 rounded-lg p-4 border-l-4 border-l-blue-400 bg-blue-50">
        <h3 className="text-sm font-bold text-gray-800 mb-3">{title}</h3>
        {children}
      </div>
    )
  }

  if (variant === 'red') {
    return (
      <div className="mb-5 border border-red-200 rounded-lg p-4 border-l-4 border-l-red-400 bg-red-50">
        <h3 className="text-sm font-bold text-gray-800 mb-3">{title}</h3>
        {children}
      </div>
    )
  }

  if (variant === 'bordered') {
    return (
      <div className="mb-5 border border-gray-200 rounded-lg p-4 border-l-4 border-l-blue-200 bg-white">
        <h3 className="text-sm font-bold text-gray-800 mb-3">{title}</h3>
        {children}
      </div>
    )
  }

  return (
    <div className="mb-5">
      <h3 className="text-base font-bold text-gray-800 mb-3">{title}</h3>
      {children}
    </div>
  )
}
