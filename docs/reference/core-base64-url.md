# `@monok-ui/core/base64-url`

Zero-DOM ES2022 RFC 4648 Section 5 Base64URL UTF-8 encoder and decoder with zero `Buffer`, `btoa`, `atob`, `TextEncoder`, or `TextDecoder` globals.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `encodeBase64UrlUtf8` {#encodeBase64UrlUtf8}

```ts signature
export declare function encodeBase64UrlUtf8(raw: string): string;
```

Encodes a UTF-8 string into unpadded URL-safe Base64URL (`-` and `_`) matching `MonokBase64UrlService` (#38).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `decodeBase64UrlUtf8` {#decodeBase64UrlUtf8}

```ts signature
export declare function decodeBase64UrlUtf8(encoded: string): string | null;
```

Decodes an unpadded or padded Base64URL string back to UTF-8, returning `null` for invalid length or characters.

Learn: [Native Services](/learn/native-services#monok-native-core).
