# `@monok-ui/core/csp-nonce`

Zero-DOM ES2022 W3C Content Security Policy Level 3 nonce validator checking Base64/Base64URL charset and minimum 128-bit entropy.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `CspNonceCheck` {#CspNonceCheck}

```ts signature
export interface CspNonceCheck {
  readonly isValid: boolean;
  readonly rawByteLength: number;
  readonly reason: 'empty' | 'invalid_charset' | 'insufficient_entropy' | null;
}
```

Diagnostic result returned by [`validateCspNonce`](/reference/core-csp-nonce#validateCspNonce).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `validateCspNonce` {#validateCspNonce}

```ts signature
import type { CspNonceCheck } from '@monok-ui/core/csp-nonce';
export declare function validateCspNonce(raw: string | null | undefined, minRawBytes?: number): CspNonceCheck;
```

Verifies that a CSP nonce uses valid Base64/Base64URL characters and encodes at least `minRawBytes` bytes (default `16`, i.e. 128 bits).

Learn: [Headless Core](/learn/headless-core#store-machine).
