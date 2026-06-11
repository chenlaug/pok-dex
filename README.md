# PokéDex

Application web de consultation des Pokémon, construite avec Next.js 16, TypeScript et Tailwind CSS.

---

## Aperçu

- Catalogue paginé des 151 premiers Pokémon
- Fiche détaillée par Pokémon : stats, types, talents, attaques et description
- Noms et textes localisés en **français** et **anglais** (via PokéAPI)
- Thème clair / sombre
- Rendu statique (SSG) — zéro requête côté client

---

## Stack

| Outil | Rôle |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework React (App Router, SSG) |
| [React 19](https://react.dev/) | UI |
| [TypeScript 5](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styles |
| [next-themes](https://github.com/pacocoursey/next-themes) | Thème clair/sombre |
| [Radix UI](https://www.radix-ui.com/) | Composants accessibles |
| [PokéAPI](https://pokeapi.co/) | Données Pokémon |

---

## Structure du projet

```
app/
├── [lang]/                   # Routing i18n (fr / en)
│   ├── page.tsx              # Catalogue paginé
│   ├── layout.tsx            # Layout avec Navbar
│   ├── dictionaries/         # Traductions JSON
│   │   ├── fr.json
│   │   └── en.json
│   └── pokemon/
│       └── [id]/
│           └── page.tsx      # Fiche détaillée
├── components/
│   ├── Navbar.tsx
│   ├── PokemonCard.tsx
│   ├── TypeBadge.tsx
│   ├── Pagination.tsx
│   ├── LangSwitcher.tsx
│   ├── ThemeToggle.tsx
│   └── BackButton.tsx
└── lib/
    ├── pokemon.ts            # Appels PokéAPI + helpers
    ├── types.ts              # Interfaces TypeScript
    ├── typeColors.ts         # Couleurs par type
    └── typeNames.ts          # Noms de types localisés
```

---

## Démarrage

### Prérequis

- Node.js 18+
- pnpm (ou npm / yarn)

### Installation

```bash
pnpm install
```

### Développement

```bash
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) — redirige automatiquement vers `/{locale}` selon la langue du navigateur.

### Production

```bash
pnpm build
pnpm start
```

---

## Internationalisation

Les URLs sont préfixées par la locale : `/fr/pokemon/1`, `/en/pokemon/1`.

Le sélecteur de langue dans la barre de navigation permet de basculer entre français et anglais. Les noms des Pokémon, les types, les stats et les descriptions s'affichent dans la langue sélectionnée grâce aux données multilingues de PokéAPI.

Pour ajouter une nouvelle langue :

1. Créer `app/[lang]/dictionaries/xx.json` en s'inspirant de `fr.json`
2. Ajouter `xx` dans `app/[lang]/dictionaries.ts`
3. Ajouter `{ lang: 'xx' }` dans les `generateStaticParams`

---

## Pages

### `/[lang]` — Catalogue

Grille de 24 Pokémon par page avec pagination. Chaque carte affiche le numéro, le sprite officiel, le nom localisé et les badges de type.

### `/[lang]/pokemon/[id]` — Fiche détaillée

- Sprite officiel haute résolution
- Description Pokédex dans la langue sélectionnée
- Taille et poids
- Talents avec description des effets
- Statistiques de base avec barre de progression colorée
- Attaques groupées par méthode d'apprentissage (niveau, CT/CS, œuf, tuteur)

---

## Source des données

Toutes les données proviennent de [PokéAPI](https://pokeapi.co/), une API REST publique et gratuite. Les réponses sont mises en cache 24 h (`revalidate: 86400`) pour limiter les appels réseau.
