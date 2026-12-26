# Tokens & Design Packs

Re-theming a multi-platform component library fails when global CSS variable names collide or when iOS, Android, and Mini-Programs read different color tables.

## The problem

Hardcoding `--primary` globally makes it impossible to render two distinct visual languages on the same screen. Meanwhile, manually translating colors into CSS, WXSS, React Native objects, and JSON drifts whenever someone tweaks contrast.

## Three-tier token scoping {#design-pack}

Monok UI isolates visual tokens into three layers:

1. **App environment tokens (`--mk-app-*`)**: minimal shared values modeled by [`AppEnvironmentTokens`](/reference/tokens#AppEnvironmentTokens) and compiled via [`compileAppEnvironmentCss`](/reference/tokens#compileAppEnvironmentCss).
2. **Design Pack tokens (`--mk-<design>-*`)**: open bundles defined by [`DesignPackTokenDefinition`](/reference/tokens#DesignPackTokenDefinition) with zero closed design-language enums.
3. **Component tokens**: local aliases derived from the active Design Pack scope (`data-mk-design`, `data-mk-preset`, `data-mk-mode`).

## Built-in Design Packs & Color Themes {#presets}

Design Packs change material, elevation, typography, corner geometry, and motion. Inside `Sculpted Solid`, `crisp`, `matte`, and `warm` share identical spacing, typography, elevation formulas, and motion springs — they differ mainly in color palette and minor radii (`card: 22 / 18 / 24`, `button: 9999 / 12 / 9999`), so they act as **color themes** stored under `presets`.

| Design Pack | `designId` | Structural difference |
| --- | --- | --- |
| **Sculpted Solid** | `solid` | Zero-blur multi-layer shadows, sans-serif typography, 3 color themes: `crisp` (blue), `matte` (slate-blue), `warm` (coral) |
| **Editorial** | `editorial` | Zero-blur flat monochrome surfaces, `0px` sharp corners, serif display typography |
| **Liquid Glass** | `glass` | `26px` optical lens radii, translucent `rgba()` surfaces with `blur(20px)`, specular highlights, and solid fallbacks |

## Compiling one source to four targets

[`compileDesignPackTokens`](/reference/tokens#compileDesignPackTokens) emits Web CSS (`webCss`), Mini-Program WXSS (`mpWxss` without `@layer`), React Native TypeScript (`rnTs`), and native JSON (`nativeJson`) from a single definition.

```ts
import {
  compileDesignPackTokens,
  contrastRatio,
  meetsWcagAA,
  type DesignPackTokenDefinition,
} from '@monok-ui/tokens';

const pack: DesignPackTokenDefinition = {
  designId: 'custom',
  name: 'Custom Pack',
  defaultPreset: 'base',
  presets: {
    base: {
      light: {
        colors: { canvas: '#F2F3F7', surface: '#FFFFFF', actionBackground: '#0062D6', actionForeground: '#FFFFFF' },
        radii: { card: 20 },
        spacing: { sm: 8, md: 16 },
        typography: { fontSans: 'system-ui, sans-serif', sizes: { md: 14 } },
        elevations: { card: '0 2px 6px rgba(17,19,24,0.06)' },
        motion: { snappy: { cssEasing: 'cubic-bezier(0.22,1,0.36,1)', durationMs: 240, rn: { damping: 24, stiffness: 280, mass: 1 } } },
      },
      dark: {
        colors: { canvas: '#111216', surface: '#1B1D24', actionBackground: '#0563D6', actionForeground: '#FFFFFF' },
        radii: { card: 20 },
        spacing: { sm: 8, md: 16 },
        typography: { fontSans: 'system-ui, sans-serif', sizes: { md: 14 } },
        elevations: { card: '0 2px 6px rgba(0,0,0,0.28)' },
        motion: { snappy: { cssEasing: 'cubic-bezier(0.22,1,0.36,1)', durationMs: 240, rn: { damping: 24, stiffness: 280, mass: 1 } } },
      },
    },
  },
};

const out = compileDesignPackTokens(pack);
const ratio = contrastRatio('#FFFFFF', '#0062D6');
const ok = meetsWcagAA('#FFFFFF', '#0062D6');
console.log(out.webCss.length, ratio.toFixed(2), ok);
```

## Contrast & parity checks {#contrast-and-diff}

- [`relativeLuminance`](/reference/tokens#relativeLuminance) applies the strict WCAG 2.1 linear threshold (`0.04045`).
- [`diffDesignPackTokens`](/reference/tokens#diffDesignPackTokens) and [`formatTokenDiffReport`](/reference/tokens#formatTokenDiffReport) compare any two packs so authors catch missing keys before porting components.

<details class="mk-aside">
<summary>Aside: Why WXSS skips @layer and forced-colors</summary>
<div>
<p>WeChat Mini-Program WXSS rejects CSS cascade layers and Windows high-contrast media queries. The compiler emits flat class selectors without <code>px → rpx</code> conversion and strips web-only <code>@media (forced-colors: active)</code> blocks cleanly.</p>
</div>
</details>

## What this unlocks

Next, connect behavior machines and tokens to browser events, overlays, and screen readers in [DOM & Accessibility](/learn/dom-and-accessibility).
