# `@monok-ui/core/aspect-crop`

Zero-DOM responsive media cover-crop and CSS `object-position` calculator that clamps focal coordinates to `[0, 1]` and rejects zero or non-finite dimensions.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `FocalPoint` {#FocalPoint}

```ts signature
export interface FocalPoint {
  readonly x: number;
  readonly y: number;
}
```

Normalized focal coordinate accepted by [`formatObjectPosition`](/reference/core-aspect-crop#formatObjectPosition) and [`computeCoverCrop`](/reference/core-aspect-crop#computeCoverCrop).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `CropRect` {#CropRect}

```ts signature
export interface CropRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly objectPosition: string;
}
```

Rounded crop bounds and CSS `object-position` string returned by [`computeCoverCrop`](/reference/core-aspect-crop#computeCoverCrop).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `formatObjectPosition` {#formatObjectPosition}

```ts signature
import type { FocalPoint } from '@monok-ui/core/aspect-crop';
export declare function formatObjectPosition(focal: FocalPoint): string;
```

Clamps a [`FocalPoint`](/reference/core-aspect-crop#FocalPoint) to `[0, 1]` and formats percentage coordinates for CSS `object-position`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `computeCoverCrop` {#computeCoverCrop}

```ts signature
import type { CropRect, FocalPoint } from '@monok-ui/core/aspect-crop';
export declare function computeCoverCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetAspect: number,
  focal?: FocalPoint,
): CropRect | null;
```

Calculates the centered/focal-aligned [`CropRect`](/reference/core-aspect-crop#CropRect) matching `targetAspect`, returning `null` for non-positive or non-finite dimensions.

Learn: [Headless Core](/learn/headless-core#store-machine).
