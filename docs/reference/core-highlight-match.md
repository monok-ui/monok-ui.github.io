# `@monok-ui/core/highlight-match`

Zero-DOM text-match highlighter modeled after Ark UI v5 / Mantine `Highlight`. Merges overlapping multi-term match intervals into XSS-safe `{ text, matched }[]` segments without HTML strings or RegExp injection.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `HighlightOptions` {#HighlightOptions}

```ts signature
export interface HighlightOptions {
  readonly caseSensitive?: boolean;
  readonly wholeWord?: boolean;
}
```

Matching options accepted by [`splitHighlightSegments`](/reference/core-highlight-match#splitHighlightSegments).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `HighlightSegment` {#HighlightSegment}

```ts signature
export interface HighlightSegment {
  readonly text: string;
  readonly matched: boolean;
}
```

Single ordered text run returned by [`splitHighlightSegments`](/reference/core-highlight-match#splitHighlightSegments).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `splitHighlightSegments` {#splitHighlightSegments}

```ts signature
import type { HighlightOptions, HighlightSegment } from '@monok-ui/core/highlight-match';
export declare function splitHighlightSegments(
  text: string,
  queries: string | readonly string[],
  options?: HighlightOptions,
): HighlightSegment[];
```

Splits `text` into contiguous [`HighlightSegment`](/reference/core-highlight-match#HighlightSegment) entries while merging overlapping or adjacent matches safely without regular expressions.

Learn: [Headless Core](/learn/headless-core#store-machine).
