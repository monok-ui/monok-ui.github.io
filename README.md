# Monok UI Documentation Site

Official documentation site and GitHub Pages host for **Monok UI** (`https://monok-ui.github.io/`).

- Main monorepo: [github.com/monok-ui/monok-ui](https://github.com/monok-ui/monok-ui)
- Live marketplace prototype: [`/marketplace/website/`](https://monok-ui.github.io/marketplace/website/)
- Terminology: [`GLOSSARY.md`](./GLOSSARY.md)

## Structure

This site follows three strictly separated sections plus Quick Starts for every mode of use:

1. **Quick Starts** — Shortest path from install to working code for CLI, React, Vue, Angular, React Native, uni-app, Web Components, and MCP.
2. **Learn** — Problem-first conceptual journey ordered by the learning graph, with collapsible Asides for depth.
3. **Guides** — Task-focused walkthroughs titled the way developers search for them.
4. **Reference** — Hand-written entries covering every public export of `@monok-ui/core/kernel`, `@monok-ui/tokens`, `@monok-ui/dom`, `@monok-ui/registry-schema`, `@monok-ui/cli`, `@monok-ui/mcp`, all 10 CLI commands, and all 5 MCP tools.

## Local Development

Clone `monok-ui` next to this repository (or set `MONOK_UI_DIR`):

```sh
pnpm install
pnpm run docs:dev      # Syncs Sculpted Solid CSS + marketplace assets, starts VitePress dev server
pnpm run verify        # Runs all 5 automated checks (examples, coverage, cross-links, links, redirects)
pnpm run docs:build    # Builds docs + generates static redirects
```

## Automated Checks (CI)

Every pull request and push to `master` checks out `monok-ui/monok-ui`, builds the workspace packages, and runs `pnpm run verify`:

1. **Examples** — Every TypeScript/JavaScript code block compiles with `tsc --noEmit` against the real `monok-ui` declarations.
2. **Coverage** — Bidirectional TypeScript Compiler API check between public exports and hand-written Reference entries (plus CLI commands and MCP tools).
3. **Cross-links** — Every inline-code mention of a covered export in Learn and Guides links to its Reference entry; every Reference entry links to Learn.
4. **Links** — Every internal link and `#anchor` resolves to an existing page and heading.
5. **Redirects** — Regenerates `url-list.json` and requires a redirect or alias in `redirects.json` for every removed page or anchor.

## License

MIT — see [`LICENSE`](./LICENSE).
