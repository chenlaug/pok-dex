import { getTypeColor } from '@/app/lib/typeColors'
import { getTypeName } from '@/app/lib/typeNames'

export default function TypeBadge({ type, lang = 'en' }: { type: string; lang?: string }) {
  const { bg, text } = getTypeColor(type)
  return (
    <span
      className="px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide"
      style={{ backgroundColor: bg, color: text }}
    >
      {getTypeName(type, lang)}
    </span>
  )
}
