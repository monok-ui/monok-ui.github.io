# `@monok-ui/core/safe-origin`

Zero-DOM W3C/WHATWG `Origin` triple parser and exact allowlist matcher. Normalizes scheme/host casing and default ports (`http:80`, `https:443`), rejects credentials, paths, queries, fragments, and opaque `null` origins, and blocks prefix-spoofing domains. Mirrors `MonokOriginService` (#43).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `SafeOrigin` {#SafeOrigin}

```ts signature
export interface SafeOrigin {
  readonly scheme: 'http' | 'https';
  readonly host: string;
  readonly port: number | null;
  readonly canonical: string;
}
```

Canonicalized origin triple returned by [`parseSafeOrigin`](/reference/core-safe-origin#parseSafeOrigin). `port` is `null` for default ports (`80` on `http`, `443` on `https`).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseSafeOrigin` {#parseSafeOrigin}

```ts signature
import type { SafeOrigin } from '@monok-ui/core/safe-origin';
export declare function parseSafeOrigin(raw: string | null | undefined): SafeOrigin | null;
```

Parses an exact `scheme://host[:port]` origin string (including bracketed IPv6 hosts). Returns `null` for `null`, userinfo credentials, paths, queries, fragments, or invalid ports.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `isAllowedOrigin` {#isAllowedOrigin}

```ts signature
export declare function isAllowedOrigin(
  candidate: string | null | undefined,
  allowlist: readonly string[],
): boolean;
```

Compares `candidate` against every valid entry in `allowlist` by exact canonical `(scheme, host, port)` equality via [`parseSafeOrigin`](/reference/core-safe-origin#parseSafeOrigin).

Learn: [Native Services](/learn/native-services#monok-native-core).
