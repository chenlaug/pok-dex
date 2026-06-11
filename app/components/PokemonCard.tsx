import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import TypeBadge from './TypeBadge'
import type { Pokemon } from '@/app/lib/types'
import type { Locale } from '@/app/[lang]/dictionaries'

export default function PokemonCard({ pokemon, lang, localizedName }: { pokemon: Pokemon; lang: Locale; localizedName?: string }) {
  const image =
    pokemon.sprites.other['official-artwork'].front_default ??
    pokemon.sprites.front_default
  const displayName = localizedName ?? pokemon.name

  return (
    <Link href={`/${lang}/pokemon/${pokemon.id}`}>
      <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
        <CardContent className="p-4 flex flex-col items-center gap-2">
          <span className="text-muted-foreground text-xs self-start">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          {image ? (
            <Image
              src={image}
              alt={displayName}
              width={96}
              height={96}
              className="drop-shadow"
            />
          ) : (
            <div className="size-24 bg-muted rounded-full" />
          )}
          <p className="font-semibold capitalize text-sm">{displayName}</p>
          <div className="flex gap-1 flex-wrap justify-center">
            {pokemon.types.map((t) => (
              <TypeBadge key={t.type.name} type={t.type.name} lang={lang} />
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
