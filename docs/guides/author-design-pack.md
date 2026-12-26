# Author a custom Design Pack

Create a scoped token bundle, verify WCAG 2.1 AA contrast, check parity against an existing pack, and compile CSS, WXSS, RN TypeScript, and native JSON outputs.

Assumes [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## 1. Define presets and light/dark tokens

Declare a [`DesignPackTokenDefinition`](/reference/tokens#DesignPackTokenDefinition) using a unique `designId`:

```ts
import {
  compileDesignPackTokens,
  diffDesignPackTokens,
  formatTokenDiffReport,
  meetsWcagAA,
  type DesignPackTokenDefinition,
} from '@monok-ui/tokens';

const brandPack: DesignPackTokenDefinition = {
  designId: 'studio',
  name: 'Studio Solid',
  defaultPreset: 'paper',
  presets: {
    paper: {
      light: {
        colors: { canvas: '#F7F7F5', surface: '#FFFFFF', actionBackground: '#1849A9', actionForeground: '#FFFFFF' },
        radii: { card: 16 },
        spacing: { sm: 8, md: 16 },
        typography: { fontSans: 'Inter, sans-serif', sizes: { md: 14 } },
        elevations: { card: '0 1px 4px rgba(0,0,0,0.08)' },
        motion: { snappy: { cssEasing: 'ease-out', durationMs: 200, rn: { damping: 24, stiffness: 260, mass: 1 } } },
      },
      dark: {
        colors: { canvas: '#121316', surface: '#1C1E23', actionBackground: '#3B7DF0', actionForeground: '#FFFFFF' },
        radii: { card: 16 },
        spacing: { sm: 8, md: 16 },
        typography: { fontSans: 'Inter, sans-serif', sizes: { md: 14 } },
        elevations: { card: '0 1px 4px rgba(0,0,0,0.32)' },
        motion: { snappy: { cssEasing: 'ease-out', durationMs: 200, rn: { damping: 24, stiffness: 260, mass: 1 } } },
      },
    },
  },
};

const compiled = compileDesignPackTokens(brandPack);
const accessible = meetsWcagAA('#FFFFFF', '#1849A9');
const report = formatTokenDiffReport(diffDesignPackTokens(brandPack, brandPack));
console.log(compiled.nativeJson.length, accessible, report);
```

## 2. Emit compiled targets

Write `compiled.webCss`, `compiled.mpWxss`, `compiled.rnTs`, and `compiled.nativeJson` inside your package's build script. See [`compileDesignPackTokens`](/reference/tokens#compileDesignPackTokens) and [`CompiledDesignPackTokens`](/reference/tokens#CompiledDesignPackTokens).

## 3. Diff token keys against Sculpted Solid

Pass your base pack and target pack to [`diffDesignPackTokens`](/reference/tokens#diffDesignPackTokens) and print the output from [`formatTokenDiffReport`](/reference/tokens#formatTokenDiffReport) to confirm no semantic keys are missing.

## 4. Check contrast in CI

Validate every foreground/background pair with [`meetsWcagAA`](/reference/tokens#meetsWcagAA) and [`contrastRatio`](/reference/tokens#contrastRatio).
