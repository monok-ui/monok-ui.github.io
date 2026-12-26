# `@monok-ui/core/separator`

Zero-DOM WAI-ARIA `Separator` semantics helper modeled after Radix UI and Base UI. Emits `role: 'none'` without `aria-orientation` when decorative, and `role: 'separator'` with `aria-orientation` when semantic.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `SeparatorOrientation` {#SeparatorOrientation}

```ts signature
export type SeparatorOrientation = 'horizontal' | 'vertical';
```

Axis accepted by [`SeparatorOptions`](/reference/core-separator#SeparatorOptions) and returned inside [`SeparatorSemantics`](/reference/core-separator#SeparatorSemantics).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `SeparatorOptions` {#SeparatorOptions}

```ts signature
import type { SeparatorOrientation } from '@monok-ui/core/separator';
export interface SeparatorOptions {
  readonly orientation?: SeparatorOrientation;
  readonly decorative?: boolean;
}
```

Input flags passed to [`resolveSeparatorSemantics`](/reference/core-separator#resolveSeparatorSemantics).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `SeparatorSemantics` {#SeparatorSemantics}

```ts signature
import type { SeparatorOrientation } from '@monok-ui/core/separator';
export interface SeparatorSemantics {
  readonly role: 'separator' | 'none';
  readonly orientation: SeparatorOrientation;
  readonly decorative: boolean;
  readonly ariaOrientation: SeparatorOrientation | undefined;
}
```

Resolved ARIA attributes returned by [`resolveSeparatorSemantics`](/reference/core-separator#resolveSeparatorSemantics). `ariaOrientation` is `undefined` when `decorative` is `true`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `resolveSeparatorSemantics` {#resolveSeparatorSemantics}

```ts signature
import type { SeparatorOptions, SeparatorSemantics } from '@monok-ui/core/separator';
export declare function resolveSeparatorSemantics(options?: SeparatorOptions): SeparatorSemantics;
```

Computes accessible divider semantics for horizontal or vertical separators without relying on DOM APIs.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).
