# `@monok-ui/core/accept-language`

Zero-DOM RFC 9110 Section 12.5.4 `Accept-Language` parser and BCP-47 negotiator honoring `q=` weights, explicit `q=0` exclusions, wildcard `*`, and prefix fallback. Mirrors `MonokAcceptLanguageService` (#42).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `AcceptLanguageRange` {#AcceptLanguageRange}

```ts signature
export interface AcceptLanguageRange {
  readonly tag: string;
  readonly quality: number;
}
```

Single parsed language range returned by [`parseAcceptLanguage`](/reference/core-accept-language#parseAcceptLanguage).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseAcceptLanguage` {#parseAcceptLanguage}

```ts signature
import type { AcceptLanguageRange } from '@monok-ui/core/accept-language';
export declare function parseAcceptLanguage(header: string | null | undefined): AcceptLanguageRange[];
```

Parses an `Accept-Language` header, drops malformed tags or out-of-range `q` weights, and sorts descending by quality while preserving declaration order on ties.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `negotiateLanguage` {#negotiateLanguage}

```ts signature
export declare function negotiateLanguage(
  header: string | null | undefined,
  supported: readonly string[],
  fallback?: string,
): string | null;
```

Selects the best matching locale from `supported`, applying exact `q=0` exclusions before `*` wildcard matching and matching BCP-47 prefixes (such as `zh-CN` to `zh-Hans`).

Learn: [Native Services](/learn/native-services#monok-native-core).
