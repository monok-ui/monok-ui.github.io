# Monok UI documentation

The site at [monok-ui.github.io](https://monok-ui.github.io/). It is built with Astro, and every demo runs the real components from [monok-ui](https://github.com/monok-ui/monok-ui).

## Run it

Clone `monok-ui` next to this folder and build the React package first. You need Node.js 22.23.4 or newer and pnpm.

```sh
cd ../monok-ui && pnpm install && pnpm run build:react
cd ../monok-ui-docs && pnpm install && pnpm run dev
```

## Where things are

| Folder | Contents |
| --- | --- |
| `src/pages` | The pages, in MDX |
| `src/demos` | One file per example. The page runs it and shows its source |
| `src/snippets` | Shell, CSS and JSON examples |
| `src/lib/site.ts` | The navigation and the list of components |
| `redirects.mjs` | Old addresses. Never remove one |

Props tables come from the comments and types in `monok-ui/packages/react/src`. Edit them there.

## Before you push

`pnpm run verify` builds the site and runs every check: types, completeness, links, old addresses, accessibility in light and dark, and phone layout.

## Add a component

1. Bring it through the browser tests in `monok-ui/packages/react/e2e`.
2. Add it to `src/lib/site.ts`, `src/components/Gallery.tsx` and `scripts/generate-props.ts`.
3. Write its page in `src/pages/components`, with at least one demo.
