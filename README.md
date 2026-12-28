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
| `src/market` | The same for market components. Its `components` folder is copied from the registry |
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

## Add a market component

1. Add its source and manifest to `monok-ui/registry`.
2. Add it to `src/lib/market.ts` and `scripts/generate-props.ts`.
3. Write an example in `src/market`, named like the component, and its page in `src/pages/market`.
4. Build and preview the site, then run `pnpm run pictures <name>`, also after a change to the component or its example. People choose by the picture, so the example has to show the component open and filled, not only the button that opens it.
