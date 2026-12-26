# `@monok-ui/core/link-header`

Zero-DOM RFC 8288 Web Linking (`Link:`) HTTP header parser with quote-aware comma splitting, unsafe-scheme rejection, and REST pagination helpers. Mirrors `MonokLinkHeaderService` (#46).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ParsedWebLink` {#ParsedWebLink}

```ts signature
export interface ParsedWebLink {
  readonly url: string;
  readonly rel: string;
  readonly title: string | null;
}
```

Single parsed link relation returned by [`parseLinkHeader`](/reference/core-link-header#parseLinkHeader).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `PaginationLinks` {#PaginationLinks}

```ts signature
export interface PaginationLinks {
  readonly next: string | null;
  readonly prev: string | null;
  readonly first: string | null;
  readonly last: string | null;
}
```

Standard pagination relation URLs returned by [`getPaginationLinks`](/reference/core-link-header#getPaginationLinks).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseLinkHeader` {#parseLinkHeader}

```ts signature
import type { ParsedWebLink } from '@monok-ui/core/link-header';
export declare function parseLinkHeader(header: string | null | undefined): ParsedWebLink[];
```

Parses comma-delimited RFC 8288 links without breaking on commas inside quoted `title` parameters. Rejects CRLF injection and `javascript:`/`data:`/`vbscript:` targets.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `getPaginationLinks` {#getPaginationLinks}

```ts signature
import type { PaginationLinks } from '@monok-ui/core/link-header';
export declare function getPaginationLinks(header: string | null | undefined): PaginationLinks;
```

Extracts the first `next`, `prev`, `first`, and `last` URLs from a `Link` header via [`parseLinkHeader`](/reference/core-link-header#parseLinkHeader).

Learn: [Native Services](/learn/native-services#monok-native-core).
