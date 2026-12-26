# Handle HTTP caching and ETags safely

Validate HTTP response headers against CRLF injection, extract `Cache-Control` `max-age`, and evaluate conditional `If-None-Match` ETags using zero-DOM helpers shared with `MonokNativeCore`.

Assumes [Native Services](/learn/native-services#monok-native-core).

## 1. Validate headers and read `max-age`

Reject unsafe names or control characters with [`isValidHttpHeaderName`](/reference/core-http-header#isValidHttpHeaderName), [`isValidHttpHeaderValue`](/reference/core-http-header#isValidHttpHeaderValue), and [`parseCacheControlMaxAge`](/reference/core-http-header#parseCacheControlMaxAge):

```ts
import {
  isValidHttpHeaderName,
  isValidHttpHeaderValue,
  parseCacheControlMaxAge,
} from '@monok-ui/core/http-header';

const okName = isValidHttpHeaderName('Cache-Control');
const okValue = isValidHttpHeaderValue('public, max-age=300');
const maxAge = okName && okValue ? parseCacheControlMaxAge('public, max-age=300') : null;
console.log(maxAge);
```

## 2. Extract safe download filenames

Pass `Content-Disposition` values through [`parseContentDispositionFilename`](/reference/core-http-header#parseContentDispositionFilename) to decode RFC 5987 `UTF-8''` filenames while blocking `..` path traversal.

## 3. Match strong and weak ETags

Use [`parseETag`](/reference/core-etag#parseETag), [`matchesETagWeak`](/reference/core-etag#matchesETagWeak), and [`matchesIfNoneMatch`](/reference/core-etag#matchesIfNoneMatch):

```ts
import { matchesETagWeak, matchesIfNoneMatch, parseETag } from '@monok-ui/core/etag';

const tag = parseETag('W/"release-70"');
const same = matchesETagWeak('W/"release-70"', '"release-70"');
const hit = matchesIfNoneMatch('"old", W/"release-70"', '"release-70"');
console.log(tag?.isWeak, same, hit);
```
