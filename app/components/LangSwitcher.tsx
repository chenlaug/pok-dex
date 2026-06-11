'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import type { Locale } from '@/app/[lang]/dictionaries'

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
]

export default function LangSwitcher({ currentLang }: { currentLang: Locale }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function switchedPath(targetLang: Locale) {
    const segments = pathname.split('/')
    segments[1] = targetLang
    const newPath = segments.join('/')
    const qs = searchParams.toString()
    return qs ? `${newPath}?${qs}` : newPath
  }

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      {LOCALES.map(({ code, label }, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="opacity-40">|</span>}
          {code === currentLang ? (
            <span className="opacity-50 cursor-default">{label}</span>
          ) : (
            <Link
              href={switchedPath(code)}
              className="hover:opacity-75 transition-opacity"
            >
              {label}
            </Link>
          )}
        </span>
      ))}
    </div>
  )
}
