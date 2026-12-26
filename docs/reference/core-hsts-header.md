# `@monok-ui/core/hsts-header`

Zero-DOM RFC 6797 `Strict-Transport-Security` (HSTS) response header parser and preload eligibility guard. Rejects CRLF/NUL/DEL injection, duplicate directives, and malformed `max-age` values. Mirrors `MonokHstsService` (#48).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `HstsPolicy` {#HstsPolicy}

```ts signature
export interface HstsPolicy {
  readonly maxAge: number;
  readonly includeSubDomains: boolean;
  readonly preload: boolean;
  readonly preloadEligible: boolean;
}
```

Parsed HSTS policy returned by [`parseHstsHeader`](/reference/core-hsts-header#parseHstsHeader).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseHstsHeader` {#parseHstsHeader}

```ts signature
import type { HstsPolicy } from '@monok-ui/core/hsts-header';
export declare function parseHstsHeader(header: string | null | undefined): HstsPolicy | null;
```

Parses an HSTS header into an [`HstsPolicy`](/reference/core-hsts-header#HstsPolicy), returning `null` for duplicate directives, control characters, or missing/invalid `max-age`.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `isHstsPreloadEligible` {#isHstsPreloadEligible}

```ts signature
export declare function isHstsPreloadEligible(header: string | null | undefined): boolean;
```

Returns `true` only when [`parseHstsHeader`](/reference/core-hsts-header#parseHstsHeader) succeeds with `maxAge >= 31536000`, `includeSubDomains: true`, and `preload: true`.

Learn: [Native Services](/learn/native-services#monok-native-core).
