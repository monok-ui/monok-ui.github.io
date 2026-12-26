# Validate CORS and `postMessage` origins safely

Prevent prefix-spoofing bypasses (`https://app.example.com.evil.test`) and opaque `null` origin acceptance by matching canonical `(scheme, host, port)` triples.

Assumes [Native Services](/learn/native-services#monok-native-core).

## 1. Parse and canonicalize an origin triple

Use [`parseSafeOrigin`](/reference/core-safe-origin#parseSafeOrigin) to normalize scheme/host casing and strip default ports (`:80` on `http`, `:443` on `https`) while rejecting credentials, paths, and fragments:

```ts
import { parseSafeOrigin } from '@monok-ui/core/safe-origin';

const clean = parseSafeOrigin('HTTPS://App.Example.COM:443');
const rejected = parseSafeOrigin('https://user:pass@app.example.com');
console.log(clean?.canonical, rejected);
```

## 2. Match against an explicit allowlist

Pass untrusted `event.origin` or CORS request origins through [`isAllowedOrigin`](/reference/core-safe-origin#isAllowedOrigin):

```ts
import { isAllowedOrigin } from '@monok-ui/core/safe-origin';

const allowlist = ['https://app.example.com'];
const ok = isAllowedOrigin('https://app.example.com:443', allowlist);
const spoof = isAllowedOrigin('https://app.example.com.evil.test', allowlist);
console.log(ok, spoof);
```

For cross-platform parity inside React Native or uni-app native modules, reuse `MonokOriginService` (`43/43` parity with `negotiateNativeLanguage` and `isNativeAllowedOrigin`).
