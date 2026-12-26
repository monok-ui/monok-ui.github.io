# `@monok-ui/core/etag`

Zero-DOM RFC 9110 Section 8.8.3 / 13.1.2 `ETag` parser, weak comparator, and `If-None-Match` matcher mirroring `MonokETagService` (#40).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ParsedETag` {#ParsedETag}

```ts signature
export interface ParsedETag {
  readonly opaqueTag: string;
  readonly isWeak: boolean;
}
```

Parsed entity tag returned by [`parseETag`](/reference/core-etag#parseETag).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseETag` {#parseETag}

```ts signature
import type { ParsedETag } from '@monok-ui/core/etag';
export declare function parseETag(raw: string): ParsedETag | null;
```

Parses strong (`"abc"`) and weak (`W/"abc"`) ETags per RFC 9110. Rejects lowercase `w/`, missing quotes, backslashes, and control characters.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `matchesETagWeak` {#matchesETagWeak}

```ts signature
export declare function matchesETagWeak(a: string, b: string): boolean;
```

Returns `true` when both inputs parse cleanly via [`parseETag`](/reference/core-etag#parseETag) and share the same `opaqueTag`.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `matchesIfNoneMatch` {#matchesIfNoneMatch}

```ts signature
export declare function matchesIfNoneMatch(header: string, currentETag: string): boolean;
```

Evaluates a comma-separated `If-None-Match` header (or `*` wildcard) against `currentETag` using weak comparison.

Learn: [Native Services](/learn/native-services#monok-native-core).
