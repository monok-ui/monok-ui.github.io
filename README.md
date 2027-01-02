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
| `src/examples` | `<component>/<example>/` with one file per platform. The page runs it and shows its source |
| `src/snippets` | Shell, CSS and JSON examples |
| `src/lib/site.ts` | The navigation and the list of components |
| `src/runtime` | What starts an example in its platform and style |
| `scripts` | Generators for props tables, examples and search, and the checks. `home-wall.py` draws the wall on the home page in Blender |
| `public/home` | Pictures of the home page. The oak is a scan from Poly Haven (CC0), the rest is rendered |
| `redirects.mjs` | Old addresses. Never remove one |

## Add a component

1. Add it to `src/lib/site.ts`, `src/components/Gallery.tsx` and `scripts/lib/targets.ts`.
2. Write its examples in `src/examples`, one file per platform, with Sculpted Solid. The first one is called `basic`. For a style for React only, add `react.glass.tsx` or `react.island.tsx` to that folder, and the component to `onReact` in `src/lib/site.ts`.
3. Write its page in `src/pages/market`. It starts with the basic example, and has a props table and a section on keyboard or accessibility.

`pnpm run check` finds what is missing.

## Before you push

`pnpm run verify` builds the site and runs every check: types, completeness, links, old addresses, accessibility in light and dark, and phone layout. `pnpm run check:docs` checks only this file, the glossary and [AGENTS.md](AGENTS.md), without a build.
