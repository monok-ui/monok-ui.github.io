# Glossary

Use each word in this one sense on the site.

- **Market**: the catalog of every listed component in Monok UI, installed from packages and styled by any Design Pack.
- **Component**: one listed component in the Market. Anything that has not passed the checks is an experiment, not a listed component.
- **Design**: a visual style shipped as a Design Pack, such as Sculpted Solid, Liquid Glass, or Nocturne. Every component uses the same markup and changes look with the chosen design.
- **Preset**: a color and corner theme within a design, such as `crisp`, `matte`, or `warm` in Sculpted Solid, or `azure`, `amber`, or `jade` in Nocturne.
- **Mode**: `light`, `dark` or `system`.
- **Token**: a scoped CSS variable that starts with `--mk-<design>-` (such as `--mk-solid-`, `--mk-glass-`, or `--mk-nocturne-`).
- **Provider**: `MonokProvider`, which applies the design, preset and mode.
- **Machine**: a store made with `createStoreMachine`.
- **Registry**: the declarative manifest index of packages in the repository, ready or not.
