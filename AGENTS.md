# AGENTS.md

The documentation site of Monok UI. It is built with Astro, and every example runs the real components from `../monok-ui`, which lies next to this folder.

**Every change follows `../monok-ui/.agents/skills/monok-change/SKILL.md`**, the same steps as in monok-ui: what to read first, which records change along with the code, and how to write the commit message. This file holds only what is different here.

**The hard rule against wasting tokens in `../monok-ui/AGENTS.md` applies here too.**

## Records

Every fact has one home, and both repositories share them.

| Fact | Home |
| --- | --- |
| How to run the site, where things are, how to add a page | [README.md](README.md) |
| What a word means on the site | [GLOSSARY.md](GLOSSARY.md) |
| Why something was decided, also about the site | A note in `../monok-ui/.agents/notes/`. This repository has none of its own |
| What is open, skipped or planned | `../monok-ui/docs/KNOWN_ISSUES.md` |
| What happened, and what was checked | Git history |

- Update README and GLOSSARY in the commit that makes them untrue. Describe the present, without history.
- When a change needs both repositories, push monok-ui first. The site is built against its `master`.

## Rules for the site

- **Props tables are generated.** Types, defaults and descriptions come from the source in monok-ui. Correct them there.
- **Examples show what readers can use.** They import only published packages and use no styles of the site.
- **Styles are for React.** Cozy Island examples are `react.tsx` and Liquid Glass examples are `react.glass.tsx`. Components that belong to no style (`player-card`, `waveform`, `track-list`, `glow-tile`) keep one example per platform (`react.tsx`, `vue.vue`, `angular.ts`, `react-native.tsx`).
- **The Market is only an entrance.** It shows each style with a poster and finds components in all of them. The pages of a component are in its style.
- **The pages of a style are made with its own components.** Styles share texts, examples and props, but no layout or stylesheet.
- **Every style example exists on React, and every example of a component without a style exists on all its platforms.** `scripts/check-site.ts` checks it.
- **Addresses stay.** A page that moves or goes gets an entry in `redirects.mjs`, and no entry is ever removed.

## Checks

Run `pnpm run verify` once per change, or only `pnpm run check:docs` when nothing but documents changed. The workflow runs all of it again before it publishes, and a failure leaves the published site as it is.
