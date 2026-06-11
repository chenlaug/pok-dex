export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  results: PokemonListItem[]
}

export interface PokemonType {
  slot: number
  type: { name: string }
}

export interface PokemonStat {
  base_stat: number
  stat: { name: string }
}

export interface PokemonAbility {
  ability: { name: string; url: string }
  is_hidden: boolean
}

export interface PokemonMove {
  move: { name: string }
  version_group_details: {
    level_learned_at: number
    move_learn_method: { name: string }
    version_group: { name: string }
  }[]
}

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonType[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  moves: PokemonMove[]
  sprites: {
    front_default: string | null
    other: {
      'official-artwork': { front_default: string | null }
    }
  }
}

export interface PokemonSpecies {
  flavor_text_entries: {
    flavor_text: string
    language: { name: string }
    version: { name: string }
  }[]
  names: {
    name: string
    language: { name: string }
  }[]
}

export interface AbilityDetail {
  name: string
  effect_entries: {
    short_effect: string
    language: { name: string }
  }[]
}
