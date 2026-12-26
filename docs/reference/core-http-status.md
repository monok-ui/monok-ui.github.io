# `@monok-ui/core/http-status`

Zero-DOM RFC 9110 Section 15 HTTP status code classifier (`1xx`–`5xx`) and automatic retryability predicate (`408`, `425`, `429`, `500`, `502`, `503`, `504`). Mirrors `MonokHttpStatusService` (#50).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `HttpStatusClass` {#HttpStatusClass}

```ts signature
export type HttpStatusClass = '1xx' | '2xx' | '3xx' | '4xx' | '5xx';
```

Normalized HTTP status class returned inside [`HttpStatusInfo`](/reference/core-http-status#HttpStatusInfo).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `HttpStatusInfo` {#HttpStatusInfo}

```ts signature
import type { HttpStatusClass } from '@monok-ui/core/http-status';
export interface HttpStatusInfo {
  readonly code: number;
  readonly statusClass: HttpStatusClass;
  readonly isInformational: boolean;
  readonly isSuccess: boolean;
  readonly isRedirect: boolean;
  readonly isClientError: boolean;
  readonly isServerError: boolean;
  readonly isRetryable: boolean;
}
```

Structured classification result returned by [`classifyHttpStatus`](/reference/core-http-status#classifyHttpStatus).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `classifyHttpStatus` {#classifyHttpStatus}

```ts signature
import type { HttpStatusInfo } from '@monok-ui/core/http-status';
export declare function classifyHttpStatus(code: number): HttpStatusInfo | null;
```

Classifies integer status codes in `100..599` into [`HttpStatusInfo`](/reference/core-http-status#HttpStatusInfo); returns `null` outside that range or for non-integers.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `isRetryableHttpStatus` {#isRetryableHttpStatus}

```ts signature
export declare function isRetryableHttpStatus(code: number): boolean;
```

Returns `true` when [`classifyHttpStatus`](/reference/core-http-status#classifyHttpStatus) reports a transient retryable code.

Learn: [Native Services](/learn/native-services#monok-native-core).
