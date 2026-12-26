# `@monok-ui/core/content-encoding`

Zero-DOM RFC 9110 Section 12.5.3 `Accept-Encoding` negotiator honoring `q=` quality weights, explicit `q=0` exclusions before wildcard `*`, and server preference order on ties. Mirrors `MonokEncodingService` (#47).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `negotiateContentEncoding` {#negotiateContentEncoding}

```ts signature
export declare function negotiateContentEncoding(
  header: string | null | undefined,
  supported?: readonly string[],
): string | null;
```

Selects the highest-weighted supported content coding (defaulting `supported` to `['br', 'gzip', 'identity']`). Returns `'identity'` for empty headers and `null` on CRLF/control injection or when all candidates are excluded with `q=0`.

Learn: [Native Services](/learn/native-services#monok-native-core).
