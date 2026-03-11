interface SectionCardProps {
  title: string
  children: React.ReactNode
}

export default function SectionCard({ title, children }: SectionCardProps) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-bold text-gray-800 border-b border-gray-200 pb-1 mb-2">{title}</h3>
      {children}
    </div>
  )
}
