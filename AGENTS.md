# AGENTS.md

The documentation site of Monok UI. It is built with Astro, and every example runs the real components from `../monok-ui`, which lies next to this folder.

**Every change follows `../monok-ui/.agents/skills/monok-change/SKILL.md`**, the same steps as in monok-ui: what to read first, which records change along with the code, and how to write the commit message. This file holds only what is different here.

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
- **Every example exists for every platform of the component**, or `scripts/check-site.ts` says why it cannot.
- **Addresses stay.** A page that moves or goes gets an entry in `redirects.mjs`, and no entry is ever removed.

## Checks

- Only the home page uses the packages that monok-ui has today. The other pages import packages that are gone, so the site as a whole does not build. Until they use the new ones, run only `pnpm run check:docs`, and look at the home page with `pnpm exec astro dev`. The published site stays as it is, because a failed build is not deployed.
- After that, run `pnpm run verify` once per change.
