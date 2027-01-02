# Monok UI documentation

The site at [monok-ui.github.io](https://monok-ui.github.io/). It is built with Astro, and every demo runs the real components from [monok-ui](https://github.com/monok-ui/monok-ui).

## Run it

Clone `monok-ui` next to this folder and build it first. You need Node.js 22.23.4 or newer and pnpm.

```sh
cd ../monok-ui && pnpm install && pnpm run build
cd ../monok-ui-docs && pnpm install && pnpm run dev
```

## Where things are

| Folder | Contents |
| --- | --- |
| `src/pages` | The pages, in MDX. Components are in `src/pages/market` |
| `src/pages/liquid-glass` | The overview and the component pages of Liquid Glass, made with its own components. Their text comes from the pages in `src/pages/market` and from the package |
| `src/examples` | `<component>/<example>/` with one file per platform. The page runs it and shows its source |
| `src/snippets` | Shell, CSS and JSON examples |
| `src/lib/site.ts` | The navigation and the list of components |
| `src/runtime` | What starts an example in its platform and style |
| `scripts` | Generators for props tables, examples and search, and the checks. `home-wall.py` draws the wall on the home page in Blender, `glass-cards.py` the pictures of the Liquid Glass overview |
| `public/home` | Pictures of the home page. The oak is a scan from Poly Haven (CC0), the rest is rendered |
| `public/liquid-glass` | Rendered pictures of the Liquid Glass pages: a card for each component, the wide scene of its page, and both at night |
| `redirects.mjs` | Old addresses. Never remove one |

## Add a component

1. Add it to `src/lib/site.ts`, `src/components/Gallery.tsx` and `scripts/lib/targets.ts`.
2. Write its React example in `src/examples/<slug>/basic/react.tsx` (Cozy Island) or `react.glass.tsx` (Liquid Glass). If it belongs to Cozy Island, add its slug to `inIsland` in `src/lib/site.ts`; for Liquid Glass, `inGlass`. For a feature component of its own, write one file per platform (`react.tsx`, `vue.vue`, `angular.ts`, `react-native.tsx`) with `standalone: true`.
3. Write its page in `src/pages/market`. It starts with the basic example, and has a props table and a section on keyboard or accessibility.

A Liquid Glass component also needs its place in `src/lib/liquid-glass.ts`, its size on the page there (and `paper` when its text has no glass of its own), a piece in `src/components/liquid-glass/pieces.tsx` and four pictures from `scripts/glass-cards.py`.

`pnpm run check` finds what is missing.

## Before you push

`pnpm run verify` builds the site and runs every check: types, completeness, links, old addresses, accessibility in light and dark, and phone layout. `pnpm run check:docs` checks only this file, the glossary and [AGENTS.md](AGENTS.md), without a build.
