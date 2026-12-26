# `@monok-ui/core/skeleton-a11y`

Zero-DOM WAI-ARIA `Skeleton` loading-placeholder semantics helper. Emits `aria-hidden: 'true'` for decorative shimmer bars and `role: 'status'` + `aria-busy: 'true'` for labeled loading regions.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `SkeletonA11yOptions` {#SkeletonA11yOptions}

```ts signature
export interface SkeletonA11yOptions {
  readonly decorative?: boolean;
  readonly label?: string;
}
```

Configuration options accepted by [`resolveSkeletonA11y`](/reference/core-skeleton-a11y#resolveSkeletonA11y). When `decorative` is omitted or `true`, assistive technologies skip the placeholder.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `SkeletonA11ySnapshot` {#SkeletonA11ySnapshot}

```ts signature
export interface SkeletonA11ySnapshot {
  readonly role: 'status' | undefined;
  readonly ariaBusy: 'true' | undefined;
  readonly ariaHidden: 'true' | undefined;
  readonly ariaLabel: string | undefined;
  readonly decorative: boolean;
}
```

Resolved ARIA attribute snapshot returned by [`resolveSkeletonA11y`](/reference/core-skeleton-a11y#resolveSkeletonA11y).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `resolveSkeletonA11y` {#resolveSkeletonA11y}

```ts signature
import type { SkeletonA11yOptions, SkeletonA11ySnapshot } from '@monok-ui/core/skeleton-a11y';
export declare function resolveSkeletonA11y(options?: SkeletonA11yOptions): SkeletonA11ySnapshot;
```

Maps [`SkeletonA11yOptions`](/reference/core-skeleton-a11y#SkeletonA11yOptions) to a deterministic [`SkeletonA11ySnapshot`](/reference/core-skeleton-a11y#SkeletonA11ySnapshot), defaulting non-decorative placeholders without a label to `'Loading'`.

Learn: [Headless Core](/learn/headless-core#store-machine).
