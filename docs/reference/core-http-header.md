# `@monok-ui/core/http-header`

Zero-DOM RFC 9110 HTTP header validators defending against CRLF injection, plus `Cache-Control` and `Content-Disposition` parsers.

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `isValidHttpHeaderName` {#isValidHttpHeaderName}

```ts signature
export declare function isValidHttpHeaderName(name: string): boolean;
```

Checks whether `name` is non-empty and consists solely of RFC 9110 Section 5.6.2 token characters (`tchar`).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `isValidHttpHeaderValue` {#isValidHttpHeaderValue}

```ts signature
export declare function isValidHttpHeaderValue(value: string): boolean;
```

Rejects CR (`\r`), LF (`\n`), NUL (`\0`), `DEL` (`0x7F`), and ASCII control characters other than horizontal tab (`\t`).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseCacheControlMaxAge` {#parseCacheControlMaxAge}

```ts signature
export declare function parseCacheControlMaxAge(headerValue: string): number | null;
```

Returns the non-negative `max-age` seconds when caching is permitted, or `null` when the header is unsafe, contains `no-store`, or lacks a valid `max-age` integer.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseContentDispositionFilename` {#parseContentDispositionFilename}

```ts signature
export declare function parseContentDispositionFilename(headerValue: string): string | null;
```

Extracts a download filename from `filename*=` (RFC 5987 UTF-8) or `filename=`, stripping directory prefixes and rejecting `.`, `..`, malformed percent-encoding, or unsafe control characters.

Learn: [Native Services](/learn/native-services#monok-native-core).
