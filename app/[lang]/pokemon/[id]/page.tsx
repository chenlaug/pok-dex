import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPokemon, getPokemonSpecies, getAbilityDetail, getPokemonList, getIdFromUrl, getLocalizedName } from '@/app/lib/pokemon'
import TypeBadge from '@/app/components/TypeBadge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import BackButton from '@/app/components/BackButton'
import { getDictionary, hasLocale, type Locale } from '../../dictionaries'

function getDescription(
  species: Awaited<ReturnType<typeof getPokemonSpecies>>,
  lang: string
): string {
  const entries = species.flavor_text_entries.filter((e) => e.language.name === lang)
  const fallback = species.flavor_text_entries.filter((e) => e.language.name === 'en')
  const entry = entries.at(-1) ?? fallback.at(-1)
  return entry?.flavor_text.replace(/[\n\f]/g, ' ') ?? ''
}

function groupMoves(pokemon: Awaited<ReturnType<typeof getPokemon>>) {
  const levelUp: { name: string; level: number }[] = []
  const machine: string[] = []
  const egg: string[] = []
  const tutor: string[] = []

  for (const m of pokemon.moves) {
    const latest = m.version_group_details.at(-1)
    if (!latest) continue
    const method = latest.move_learn_method.name
    const name = m.move.name.replace(/-/g, ' ')

    if (method === 'level-up') {
      levelUp.push({ name, level: latest.level_learned_at })
    } else if (method === 'machine') {
      machine.push(name)
    } else if (method === 'egg') {
      egg.push(name)
    } else if (method === 'tutor') {
      tutor.push(name)
    }
  }

  levelUp.sort((a, b) => a.level - b.level)
  return { levelUp, machine, egg, tutor }
}

export async function generateStaticParams() {
  const list = await getPokemonList(0, 151)
  const locales = ['fr', 'en']
  return list.results.flatMap((item) =>
    locales.map((lang) => ({ lang, id: String(getIdFromUrl(item.url)) }))
  )
}

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>
}) {
  const { lang, id } = await params
  if (!hasLocale(lang)) notFound()

  const dict = await getDictionary(lang as Locale)

  const [pokemon, species] = await Promise.all([
    getPokemon(id).catch(() => notFound()),
    getPokemonSpecies(parseInt(id)).catch(() => null),
  ])

  const abilitiesWithDesc = await Promise.all(
    pokemon.abilities.map(async (a) => {
      const detail = await getAbilityDetail(a.ability.name).catch(() => null)
      const shortEffect =
        detail?.effect_entries.find((e) => e.language.name === lang)?.short_effect ??
        detail?.effect_entries.find((e) => e.language.name === 'en')?.short_effect ??
        null
      return { ...a, shortEffect }
    })
  )

  const localizedName = species ? getLocalizedName(species, lang, pokemon.name) : pokemon.name
  const description = species ? getDescription(species, lang) : ''
  const moves = groupMoves(pokemon)

  const image =
    pokemon.sprites.other['official-artwork'].front_default ??
    pokemon.sprites.front_default

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <BackButton label={dict.pokemon.back} />

      <Card className="overflow-hidden">
        {/* Hero */}
        <CardHeader className="bg-muted flex flex-col items-center py-10 gap-3">
          <span className="text-muted-foreground text-sm">
            #{String(pokemon.id).padStart(3, '0')}
          </span>
          {image ? (
            <Image src={image} alt={pokemon.name} width={200} height={200} className="drop-shadow-xl" priority />
          ) : (
            <div className="size-48 bg-background rounded-full" />
          )}
          <h1 className="text-3xl font-bold capitalize">{localizedName}</h1>
          <div className="flex gap-2">
            {pokemon.types.map((t) => (
              <TypeBadge key={t.type.name} type={t.type.name} lang={lang} />
            ))}
          </div>
        </CardHeader>

        <CardContent className="p-6 flex flex-col gap-6">

          {/* Description */}
          {description && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                {dict.pokemon.description}
              </h2>
              <p className="text-sm leading-relaxed">{description}</p>
            </div>
          )}

          {/* Physique */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{dict.pokemon.height}</p>
              <p className="text-lg font-semibold">{(pokemon.height / 10).toFixed(1)} m</p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">{dict.pokemon.weight}</p>
              <p className="text-lg font-semibold">{(pokemon.weight / 10).toFixed(1)} kg</p>
            </div>
          </div>

          {/* Talents avec description */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
              {dict.pokemon.abilities}
            </h2>
            <div className="flex flex-col gap-2">
              {abilitiesWithDesc.map((a) => (
                <div
                  key={a.ability.name}
                  className={`rounded-lg px-4 py-3 ${
                    a.is_hidden
                      ? 'bg-purple-100 dark:bg-purple-900/40'
                      : 'bg-muted'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium capitalize text-sm">
                      {a.ability.name.replace(/-/g, ' ')}
                    </span>
                    {a.is_hidden && (
                      <span className="text-xs text-purple-500">{dict.pokemon.hidden}</span>
                    )}
                  </div>
                  {a.shortEffect && (
                    <p className="text-xs text-muted-foreground leading-relaxed">{a.shortEffect}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
              {dict.pokemon.stats}
            </h2>
            <div className="flex flex-col gap-2.5">
              {pokemon.stats.map((s) => {
                const pct = Math.min(100, (s.base_stat / 255) * 100)
                const color = s.base_stat >= 100 ? '#22c55e' : s.base_stat >= 60 ? '#eab308' : '#ef4444'
                const statName =
                  dict.pokemon.stat_names[s.stat.name as keyof typeof dict.pokemon.stat_names] ??
                  s.stat.name
                return (
                  <div key={s.stat.name} className="flex items-center gap-3">
                    <span className="text-xs font-medium text-muted-foreground w-20 shrink-0">{statName}</span>
                    <span className="text-sm font-bold w-8 text-right shrink-0">{s.base_stat}</span>
                    <div className="flex-1 bg-muted rounded-full h-2.5">
                      <div className="h-2.5 rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Attaques */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">
              {dict.pokemon.moves}
            </h2>
            <div className="flex flex-col gap-4">

              {moves.levelUp.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">{dict.pokemon.moves_level}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {moves.levelUp.map((m) => (
                      <span key={m.name} className="inline-flex items-center gap-1 bg-muted rounded px-2 py-1 text-xs capitalize">
                        <span className="text-primary font-semibold">{dict.pokemon.level_abbr}{m.level}</span>
                        {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {moves.machine.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">{dict.pokemon.moves_machine}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {moves.machine.map((name) => (
                      <span key={name} className="bg-muted rounded px-2 py-1 text-xs capitalize">{name}</span>
                    ))}
                  </div>
                </div>
              )}

              {moves.egg.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">{dict.pokemon.moves_egg}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {moves.egg.map((name) => (
                      <span key={name} className="bg-muted rounded px-2 py-1 text-xs capitalize">{name}</span>
                    ))}
                  </div>
                </div>
              )}

              {moves.tutor.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">{dict.pokemon.moves_tutor}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {moves.tutor.map((name) => (
                      <span key={name} className="bg-muted rounded px-2 py-1 text-xs capitalize">{name}</span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

        </CardContent>
      </Card>
    </main>
  )
}
