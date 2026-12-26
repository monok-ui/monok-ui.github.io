# `@monok-ui/core/download-trigger`

Zero-DOM download descriptor and filename sanitizer modeled after Ark UI v5 `DownloadTrigger`. Strips path traversal segments, control characters, and Windows reserved device names while validating MIME essence tokens.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `DownloadDescriptor` {#DownloadDescriptor}

```ts signature
export interface DownloadDescriptor {
  readonly fileName: string;
  readonly mimeType: string;
  readonly valid: boolean;
}
```

Validated download metadata returned by [`createDownloadDescriptor`](/reference/core-download-trigger#createDownloadDescriptor).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `sanitizeDownloadFilename` {#sanitizeDownloadFilename}

```ts signature
export declare function sanitizeDownloadFilename(
  raw: string | null | undefined,
  fallback?: string,
): string;
```

Replaces unsafe filesystem characters, removes traversal dot runs, guards Windows reserved names (`CON`, `NUL`, `COM1`–`COM9`, `LPT1`–`LPT9`), and truncates to 128 characters.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createDownloadDescriptor` {#createDownloadDescriptor}

```ts signature
import type { DownloadDescriptor } from '@monok-ui/core/download-trigger';
export declare function createDownloadDescriptor(
  fileName: string,
  mimeType?: string,
): DownloadDescriptor;
```

Combines [`sanitizeDownloadFilename`](/reference/core-download-trigger#sanitizeDownloadFilename) with RFC 9110 MIME essence validation to return a [`DownloadDescriptor`](/reference/core-download-trigger#DownloadDescriptor).

Learn: [Headless Core](/learn/headless-core#store-machine).
