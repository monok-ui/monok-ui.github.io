# `@monok-ui/core/range-header`

Zero-DOM RFC 9110 Section 14.1.2 HTTP `Range: bytes=...` single-range parser supporting explicit, open-ended, and suffix byte ranges while rejecting inverted or out-of-bounds intervals. Mirrors `MonokRangeHeaderService` (#45).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ResolvedByteRange` {#ResolvedByteRange}

```ts signature
export interface ResolvedByteRange {
  readonly start: number;
  readonly end: number;
  readonly length: number;
  readonly contentRange: string;
}
```

Validated byte interval and formatted `Content-Range` header returned by [`parseByteRangeHeader`](/reference/core-range-header#parseByteRangeHeader).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseByteRangeHeader` {#parseByteRangeHeader}

```ts signature
import type { ResolvedByteRange } from '@monok-ui/core/range-header';
export declare function parseByteRangeHeader(
  header: string | null | undefined,
  totalLength: number,
): ResolvedByteRange | null;
```

Parses `bytes=start-end`, `bytes=start-`, and `bytes=-suffix` against `totalLength`, returning `null` for non-`bytes` units, invalid bounds, or non-positive totals.

Learn: [Native Services](/learn/native-services#monok-native-core).
