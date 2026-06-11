import type { AbilityDetail, Pokemon, PokemonListResponse, PokemonSpecies } from './types'

const BASE = 'https://pokeapi.co/api/v2'

export function getIdFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean)
  return parseInt(parts[parts.length - 1])
}

export async function getPokemonList(offset = 0, limit = 24): Promise<PokemonListResponse> {
  const res = await fetch(`${BASE}/pokemon?offset=${offset}&limit=${limit}`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error('Failed to fetch Pokemon list')
  return res.json()
}

export async function getPokemon(nameOrId: string | number): Promise<Pokemon> {
  const res = await fetch(`${BASE}/pokemon/${nameOrId}`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(`Pokemon not found: ${nameOrId}`)
  return res.json()
}

export async function getPokemonSpecies(id: number): Promise<PokemonSpecies> {
  const res = await fetch(`${BASE}/pokemon-species/${id}`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(`Species not found: ${id}`)
  return res.json()
}

export function getLocalizedName(species: PokemonSpecies, lang: string, fallback: string): string {
  return species.names.find((n) => n.language.name === lang)?.name ?? fallback
}

export async function getAbilityDetail(name: string): Promise<AbilityDetail> {
  const res = await fetch(`${BASE}/ability/${name}`, {
    next: { revalidate: 86400 },
  })
  if (!res.ok) throw new Error(`Ability not found: ${name}`)
  return res.json()
}
