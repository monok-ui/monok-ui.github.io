# Switch Design Packs vs color themes

Show visitors the structural difference between `Sculpted Solid`, `Editorial`, and `Liquid Glass`, while keeping `Crisp`, `Matte`, and `Warm` grouped as color themes inside `Sculpted Solid`.

Assumes [Tokens & Design Packs](/learn/tokens-and-design-packs#presets).

## 1. Decide what belongs in each switcher

- Use a **Design Pack** switcher (`data-mk-design`) when changing material, elevation shadows, corner radii, typography, or motion curves.
- Use a **Color Theme** switcher (`data-mk-preset`) when changing palette colors and subtle radius tweaks inside the same Design Pack.
- Use a **Color Mode** switcher (`data-mk-mode`) for `light` vs `dark` polarity.

## 2. Load each Design Pack stylesheet

```ts
import '@monok-ui/design-sculpted-solid/index.css';
import '@monok-ui/design-editorial/index.css';
import '@monok-ui/design-liquid-glass/index.css';
```

## 3. Scope each region independently

```html
<div data-mk-design="solid" data-mk-preset="warm" data-mk-mode="light">
  <button type="button" data-scope="button" data-part="root" data-variant="primary">
    Sculpted Solid · Warm theme
  </button>
</div>

<div data-mk-design="editorial" data-mk-mode="light">
  <button type="button" data-scope="button" data-part="root" data-variant="primary">
    Editorial · 0px monochrome
  </button>
</div>

<div data-mk-design="glass" data-mk-mode="light">
  <button type="button" data-scope="button" data-part="root" data-variant="primary">
    Liquid Glass · optical lens
  </button>
</div>
```

## 4. Verify contrast and token parity

Before adding a new color theme preset to a Design Pack, verify foreground/background contrast with [`meetsWcagAA`](/reference/tokens#meetsWcagAA) and check missing semantic keys with [`diffDesignPackTokens`](/reference/tokens#diffDesignPackTokens).

See the live three-pack strip at [Open Component Marketplace ↗](https://monok-ui.github.io/marketplace/website/#pack-compare-strip).
