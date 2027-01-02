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
| `src/pages` | The pages. Guides and the components that belong to no style are in MDX |
| `src/pages/market` | The Market: a poster for each style, a search through all of them, and the components of no style |
| `src/pages/cozy-island`, `src/pages/liquid-glass` | The pages of each style, made with its own components. Their parts are in `src/components` |
| `src/texts` | What is written about each component of a style. A link to another component is only its slug |
| `src/examples` | `<component>/<example>/` with one file per platform. The page runs it and shows its source |
| `src/snippets` | Shell, CSS and JSON examples |
| `src/lib/site.ts` | The navigation and the list of components |
| `src/runtime` | What starts an example in its platform and style |
| `scripts` | Generators for props tables, examples and search, and the checks. Three draw pictures in Blender: `home-wall.py` the wall of the home page, `glass-cards.py` Liquid Glass, `island-scenes.py` Cozy Island |
| `public/home` | Pictures of the home page. The oak is a scan from Poly Haven (CC0), the rest is rendered |
| `public/liquid-glass`, `public/cozy-island` | Rendered pictures: the card of each component, the scene of its page, and both at night |
| `redirects.mjs` | Old addresses. Never remove one |

## Add a component

1. Add it to `src/lib/site.ts`, with its slug in `inIsland` or `inGlass` for the styles that have it.
2. Write its example in `src/examples/<slug>/basic`: `react.tsx` for Cozy Island, `react.glass.tsx` for Liquid Glass.
3. Write `src/texts/<slug>.md`, with a section on keyboard or accessibility.
4. Give it a place in `src/lib/cozy-island.ts` or `src/lib/liquid-glass.ts`, a piece in `pieces.tsx` of that style, and four pictures from the script of the style.

A component that belongs to no style gets `standalone: true`, one example per platform, a page in `src/pages/market` and an entry in `scripts/lib/targets.ts`.

`pnpm run check` finds what is missing.

## Before you push

`pnpm run verify` builds the site and runs every check: types, completeness, links, old addresses, accessibility in light and dark, and phone layout. `pnpm run check:docs` checks only this file, the glossary and [AGENTS.md](AGENTS.md), without a build.
