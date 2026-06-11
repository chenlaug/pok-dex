import Image from 'next/image'
import Link from 'next/link'
import { getPokemon } from '@/app/lib/pokemon'
import TypeBadge from '@/app/components/TypeBadge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const STAT_NAMES: Record<string, string> = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Att. Spé.',
  'special-defense': 'Déf. Spé.',
  speed: 'Vitesse',
}

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const pokemon = await getPokemon(id)
  const image =
    pokemon.sprites.other['official-artwork'].front_default ??
    pokemon.sprites.front_default

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <Button asChild variant="ghost" className="mb-6 -ml-2">
        <Link href="/">← Retour au catalogue</Link>
      </Button>

      <Card className="overflow-hidden">
        {/* Hero */}
        <CardHeader className="bg-muted flex flex-col items-center py-10 gap-3">
          <span className="text-muted-foreground text-sm">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          {image ? (
            <Image
              src={image}
              alt={pokemon.name}
              width={200}
              height={200}
              className="drop-shadow-xl"
              priority
            />
          ) : (
            <div className="size-48 bg-background rounded-full" />
          )}
          <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
          <div className="flex gap-2">
            {pokemon.types.map((t) => (
              <TypeBadge key={t.type.name} type={t.type.name} />
            ))}
          </div>
        </CardHeader>

        <CardContent className="p-6 flex flex-col gap-6">
          {/* Physique */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Taille</p>
              <p className="text-lg font-semibold">{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Poids</p>
              <p className="text-lg font-semibold">{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>

          {/* Talents */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
              Talents
            </h2>
            <div className="flex gap-2 flex-wrap">
              {pokemon.abilities.map((a) => (
                <span
                  key={a.ability.name}
                  className={`px-3 py-1 rounded-full text-sm capitalize ${
                    a.is_hidden
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {a.ability.name.replace(/-/g, ' ')}
                  {a.is_hidden && (
                    <span className="ml-1 text-xs opacity-70">(caché)</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
              Statistiques de base
            </h2>
            <div className="flex flex-col gap-2.5">
              {pokemon.stats.map((s) => {
                const pct = Math.min(100, (s.base_stat / 255) * 100)
                const color =
                  s.base_stat >= 100 ? '#22c55e' : s.base_stat >= 60 ? '#eab308' : '#ef4444'
                return (
                  <div key={s.stat.name} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-muted-foreground w-20 shrink-0">
                      {STAT_NAMES[s.stat.name] ?? s.stat.name}
                    </span>
                    <span className="text-sm font-bold w-8 text-right shrink-0">
                      {s.base_stat}
                    </span>
                    <div className="flex-1 bg-muted rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
