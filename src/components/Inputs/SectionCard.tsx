interface SectionCardProps {
  title: string
  children: React.ReactNode
}

export default function SectionCard({ title, children }: SectionCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
      <h3 className="text-[1.1rem] font-bold text-gray-800 border-b border-gray-200 pb-2 mb-3">{title}</h3>
      {children}
    </div>
  )
}
