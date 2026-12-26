# `@monok-ui/core/progress-label`

Zero-DOM WAI-ARIA `progressbar` projection helper modeled after React Aria and Radix UI. Suppresses `aria-valuenow` and `aria-valuetext` when indeterminate so assistive technology announces busy state accurately rather than `"0%"`.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ProgressLabelOptions` {#ProgressLabelOptions}

```ts signature
export interface ProgressLabelOptions {
  readonly value?: number | null;
  readonly min?: number;
  readonly max?: number;
  readonly indeterminate?: boolean;
  readonly unit?: string;
}
```

Input options accepted by [`resolveProgressLabel`](/reference/core-progress-label#resolveProgressLabel).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ProgressLabelSnapshot` {#ProgressLabelSnapshot}

```ts signature
export interface ProgressLabelSnapshot {
  readonly role: 'progressbar';
  readonly min: number;
  readonly max: number;
  readonly value: number | null;
  readonly percent: number | null;
  readonly indeterminate: boolean;
  readonly ariaValueNow: number | undefined;
  readonly ariaValueMin: number;
  readonly ariaValueMax: number;
  readonly ariaValueText: string | undefined;
}
```

Resolved ARIA attributes returned by [`resolveProgressLabel`](/reference/core-progress-label#resolveProgressLabel).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `resolveProgressLabel` {#resolveProgressLabel}

```ts signature
import type { ProgressLabelOptions, ProgressLabelSnapshot } from '@monok-ui/core/progress-label';
export declare function resolveProgressLabel(options?: ProgressLabelOptions): ProgressLabelSnapshot;
```

Clamps determinate values to `[min, max]` and suppresses `ariaValueNow` / `ariaValueText` when `indeterminate` is `true` or `value` is nullish or non-finite.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).
