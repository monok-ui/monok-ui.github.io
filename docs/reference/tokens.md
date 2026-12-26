# `@monok-ui/tokens`

Open 3-tier token compiler, WCAG 2.1 contrast helpers, and Design Pack parity comparator.

Learn more in [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `ColorMode` {#ColorMode}

```ts signature
export type ColorMode = 'light' | 'dark';
```

Active color polarity key used inside each preset's token table.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `Direction` {#Direction}

```ts signature
export type Direction = 'ltr' | 'rtl';
```

Document writing direction emitted on `--mk-app-*` environment CSS.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `RnShadowSpec` {#RnShadowSpec}

```ts signature
export interface RnShadowSpec {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}
```

React Native iOS shadow and Android elevation properties emitted inside `tokens.rn.ts`.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `ElevationSpec` {#ElevationSpec}

```ts signature
import type { RnShadowSpec } from '@monok-ui/tokens';
export interface ElevationSpec {
  css: string;
  rn: RnShadowSpec;
}
```

Cross-platform elevation entry pairing a CSS `box-shadow` string with a [`RnShadowSpec`](/reference/tokens#RnShadowSpec).

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `SpringSpec` {#SpringSpec}

```ts signature
export interface SpringSpec {
  cssEasing: string;
  durationMs: number;
  rn: { damping: number; stiffness: number; mass: number };
}
```

Motion curve specification mapping CSS cubic-bezier duration directly to React Native spring physics.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `AppEnvironmentTokens` {#AppEnvironmentTokens}

```ts signature
import type { Direction } from '@monok-ui/tokens';
export interface AppEnvironmentTokens {
  accent: string;
  fontSans: string;
  direction: Direction;
  reducedMotion: boolean;
  highContrast: boolean;
}
```

Tier-1 environment token shape shared across all Design Packs.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `defaultAppEnvironment` {#defaultAppEnvironment}

```ts signature
import type { AppEnvironmentTokens } from '@monok-ui/tokens';
export declare const defaultAppEnvironment: AppEnvironmentTokens;
```

Default Tier-1 token values passed when [`compileAppEnvironmentCss`](/reference/tokens#compileAppEnvironmentCss) is called with no argument.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `DesignPackModeTokens` {#DesignPackModeTokens}

```ts signature
import type { ElevationSpec, SpringSpec } from '@monok-ui/tokens';
export interface DesignPackModeTokens {
  colors: Record<string, string>;
  radii: Record<string, number>;
  spacing: Record<string, number>;
  typography: { fontSans: string; sizes: Record<string, number> };
  elevations: Record<string, ElevationSpec | string>;
  motion: Record<string, SpringSpec>;
}
```

Complete token set for a single `(preset, ColorMode)` entry.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `DesignPackTokenDefinition` {#DesignPackTokenDefinition}

```ts signature
import type { ColorMode, DesignPackModeTokens } from '@monok-ui/tokens';
export interface DesignPackTokenDefinition {
  designId: string;
  name: string;
  defaultPreset: string;
  presets: Record<string, Record<ColorMode, DesignPackModeTokens>>;
}
```

Input schema for [`compileDesignPackTokens`](/reference/tokens#compileDesignPackTokens) and [`diffDesignPackTokens`](/reference/tokens#diffDesignPackTokens). Uses open string keys so third-party packs never patch core enums.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `CompiledDesignPackTokens` {#CompiledDesignPackTokens}

```ts signature
export interface CompiledDesignPackTokens {
  webCss: string;
  mpWxss: string;
  rnTs: string;
  nativeJson: string;
}
```

Four target outputs emitted by [`compileDesignPackTokens`](/reference/tokens#compileDesignPackTokens).

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `compileAppEnvironmentCss` {#compileAppEnvironmentCss}

```ts signature
import type { AppEnvironmentTokens } from '@monok-ui/tokens';
export declare function compileAppEnvironmentCss(env?: AppEnvironmentTokens): string;
```

Emits scoped `--mk-app-*` CSS custom properties. Falls back to [`defaultAppEnvironment`](/reference/tokens#defaultAppEnvironment) when `env` is omitted.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `compileDesignPackTokens` {#compileDesignPackTokens}

```ts signature
import type { CompiledDesignPackTokens, DesignPackTokenDefinition } from '@monok-ui/tokens';
export declare function compileDesignPackTokens(pack: DesignPackTokenDefinition): CompiledDesignPackTokens;
```

Compiles a [`DesignPackTokenDefinition`](/reference/tokens#DesignPackTokenDefinition) into Web CSS (`@layer monok.tokens`), flat WXSS (no `@layer`, no `px -> rpx`), React Native TypeScript, and pure JSON for native Swift/Kotlin checks.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#design-pack).

## `relativeLuminance` {#relativeLuminance}

```ts signature
export declare function relativeLuminance(hex: string): number;
```

Computes WCAG 2.1 relative luminance for a hex color string using the strict `0.04045` linear cutoff. Returns a value between `0` and `1`.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `contrastRatio` {#contrastRatio}

```ts signature
export declare function contrastRatio(hexA: string, hexB: string): number;
```

Computes the symmetric WCAG contrast ratio `(L1 + 0.05) / (L2 + 0.05)` between two hex colors using [`relativeLuminance`](/reference/tokens#relativeLuminance).

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `meetsWcagAA` {#meetsWcagAA}

```ts signature
export declare function meetsWcagAA(fg: string, bg: string, largeText?: boolean): boolean;
```

Returns `true` when [`contrastRatio`](/reference/tokens#contrastRatio) meets `4.5:1` for normal text or `3.0:1` when `largeText` is `true`.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `TokenCategory` {#TokenCategory}

```ts signature
export type TokenCategory = 'colors' | 'radii' | 'spacing' | 'typography.sizes' | 'elevations' | 'motion';
```

Token group key reported inside [`TokenDiffResult`](/reference/tokens#TokenDiffResult).

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `TokenDiffResult` {#TokenDiffResult}

```ts signature
import type { ColorMode, TokenCategory } from '@monok-ui/tokens';
export interface TokenDiffResult {
  baseDesignId: string;
  targetDesignId: string;
  basePreset: string;
  targetPreset: string;
  mode: ColorMode;
  onlyInBase: Array<{ category: TokenCategory; key: string }>;
  onlyInTarget: Array<{ category: TokenCategory; key: string }>;
  sharedKeyCount: number;
  changedValues: Array<{ category: TokenCategory; key: string; baseValue: string; targetValue: string }>;
}
```

Structured parity delta returned by [`diffDesignPackTokens`](/reference/tokens#diffDesignPackTokens).

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `diffDesignPackTokens` {#diffDesignPackTokens}

```ts signature
import type { ColorMode, DesignPackTokenDefinition, TokenDiffResult } from '@monok-ui/tokens';
export declare function diffDesignPackTokens(
  basePack: DesignPackTokenDefinition,
  targetPack: DesignPackTokenDefinition,
  options?: { basePreset?: string; targetPreset?: string; mode?: ColorMode },
): TokenDiffResult;
```

Compares semantic token keys and serialized values between two open Design Packs without DOM dependencies.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).

## `formatTokenDiffReport` {#formatTokenDiffReport}

```ts signature
import type { TokenDiffResult } from '@monok-ui/tokens';
export declare function formatTokenDiffReport(diff: TokenDiffResult): string;
```

Formats a [`TokenDiffResult`](/reference/tokens#TokenDiffResult) as a human-readable multi-line text summary.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#contrast-and-diff).
