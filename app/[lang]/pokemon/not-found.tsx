'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'

const text = {
  fr: {
    title: 'Pokémon introuvable',
    description: "Ce Pokémon n'existe pas dans le Pokédex.",
    back: '← Retour au catalogue',
  },
  en: {
    title: 'Pokémon not found',
    description: "This Pokémon doesn't exist in the Pokédex.",
    back: '← Back to catalogue',
  },
}

export default function PokemonNotFound() {
  const params = useParams()
  const lang = (params?.lang as string) === 'en' ? 'en' : 'fr'
  const t = text[lang]

  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center gap-6">
      <span className="text-8xl">?</span>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>
      <Button asChild>
        <Link href={`/${lang}`}>{t.back}</Link>
      </Button>
    </main>
  )
}
