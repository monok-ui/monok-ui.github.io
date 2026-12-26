# `@monok-ui/core/vary-header`

Zero-DOM RFC 9110 Section 12.5.5 `Vary:` HTTP response header parser, normalizer, and merger with wildcard `*` detection and CRLF/token guards. Mirrors `MonokVaryService` (#49).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ParsedVaryHeader` {#ParsedVaryHeader}

```ts signature
export interface ParsedVaryHeader {
  readonly headers: string[];
  readonly wildcard: boolean;
}
```

Normalized header list and wildcard indicator returned by [`parseVaryHeader`](/reference/core-vary-header#parseVaryHeader).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseVaryHeader` {#parseVaryHeader}

```ts signature
import type { ParsedVaryHeader } from '@monok-ui/core/vary-header';
export declare function parseVaryHeader(header: string | null | undefined): ParsedVaryHeader | null;
```

Lowercases and deduplicates comma-delimited HTTP field tokens into a [`ParsedVaryHeader`](/reference/core-vary-header#ParsedVaryHeader), returning `{ headers: ['*'], wildcard: true }` if `*` appears and `null` on control characters or invalid token syntax.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `mergeVaryHeaders` {#mergeVaryHeaders}

```ts signature
export declare function mergeVaryHeaders(...headers: Array<string | null | undefined>): string | null;
```

Merges multiple `Vary` header values via [`parseVaryHeader`](/reference/core-vary-header#parseVaryHeader), returning `'*'` if any input contains a wildcard or `null` if any input is invalid.

Learn: [Native Services](/learn/native-services#monok-native-core).
