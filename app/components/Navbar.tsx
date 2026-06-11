import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
import LangSwitcher from './LangSwitcher'
import type { Locale } from '@/app/[lang]/dictionaries'

export default function Navbar({ lang }: { lang: Locale }) {
  return (
    <nav className="bg-primary text-primary-foreground shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-8">
        <Link href={`/${lang}`} className="text-xl font-bold tracking-wide">
          PokéDex
        </Link>
        <div className="flex-1" />
        <LangSwitcher currentLang={lang} />
        <ThemeToggle />
      </div>
    </nav>
  )
}
