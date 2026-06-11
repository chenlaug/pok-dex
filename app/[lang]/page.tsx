import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { getDictionary, hasLocale, type Locale } from './dictionaries'
import { getPokemonList, getPokemon, getPokemonSpecies, getLocalizedName, getIdFromUrl } from '@/app/lib/pokemon'
import PokemonCard from '@/app/components/PokemonCard'
import Pagination from '@/app/components/Pagination'

const PAGE_SIZE = 24

export function generateStaticParams() {
  return [{ lang: 'fr' }, { lang: 'en' }]
}

async function CatalogueGrid({
  lang,
  page,
  dict,
}: {
  lang: Locale
  page: number
  dict: Awaited<ReturnType<typeof getDictionary>>
}) {
  const offset = (page - 1) * PAGE_SIZE
  const list = await getPokemonList(offset, PAGE_SIZE)
  const pokemons = await Promise.all(
    list.results.map((item) => getPokemon(getIdFromUrl(item.url)))
  )
  const speciesList = await Promise.all(
    pokemons.map((p) => getPokemonSpecies(p.id).catch(() => null))
  )

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {pokemons.map((p, i) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            lang={lang}
            localizedName={speciesList[i] ? getLocalizedName(speciesList[i]!, lang, p.name) : undefined}
          />
        ))}
      </div>
      <Pagination
        page={page}
        totalCount={list.count}
        pageSize={PAGE_SIZE}
        lang={lang}
        dict={dict.pagination}
      />
    </>
  )
}

export default async function CataloguePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>
  searchParams: Promise<{ page?: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  const { page: pageStr } = await searchParams
  const page = Math.max(1, parseInt(pageStr ?? '1') || 1)
  const dict = await getDictionary(lang as Locale)

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">{dict.catalogue.title}</h1>
      <p className="text-muted-foreground mb-8">{dict.catalogue.subtitle}</p>
      <Suspense
        key={page}
        fallback={
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
          </div>
        }
      >
        <CatalogueGrid lang={lang as Locale} page={page} dict={dict} />
      </Suspense>
    </main>
  )
}
