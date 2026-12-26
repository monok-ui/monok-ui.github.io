# `@monok-ui/core/mime-type`

Zero-DOM RFC 9110 Section 8.3.1 Media Type (MIME) parser, accept-pattern matcher, and active-content inline safety guard mirroring `MonokMimeService` (#41).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ParsedMimeType` {#ParsedMimeType}

```ts signature
export interface ParsedMimeType {
  readonly type: string;
  readonly subtype: string;
  readonly essence: string;
  readonly charset: string | null;
  readonly isSafeInline: boolean;
}
```

Structured media type returned by [`parseMimeType`](/reference/core-mime-type#parseMimeType). Marks `text/html`, `text/javascript`, `text/xml`, `application/javascript`, `application/x-javascript`, `application/xhtml+xml`, `application/xml`, and `image/svg+xml` as `isSafeInline: false`.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseMimeType` {#parseMimeType}

```ts signature
import type { ParsedMimeType } from '@monok-ui/core/mime-type';
export declare function parseMimeType(raw: string | null | undefined): ParsedMimeType | null;
```

Lowercases `type/subtype`, extracts an optional quoted or unquoted `charset` parameter, and rejects malformed tokens or extra slashes.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `matchesMimePattern` {#matchesMimePattern}

```ts signature
export declare function matchesMimePattern(rawMime: string, pattern: string): boolean;
```

Matches a MIME string against `*/*`, `type/*`, or an exact `type/subtype` accept pattern using [`parseMimeType`](/reference/core-mime-type#parseMimeType).

Learn: [Native Services](/learn/native-services#monok-native-core).
