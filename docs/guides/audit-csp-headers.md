# Audit Content-Security-Policy headers and nonces

Verify CSP Level 3 headers for dangerous script directives, duplicate declarations, and weak nonces using zero-DOM helpers shared with `MonokNativeCore`.

Assumes [Native Services](/learn/native-services#monok-native-core).

## 1. Validate nonce entropy

Check generated script nonces with [`validateCspNonce`](/reference/core-csp-nonce#validateCspNonce) before rendering templates:

```ts
import { validateCspNonce } from '@monok-ui/core/csp-nonce';

const check = validateCspNonce('MDEyMzQ1Njc4OWFiY2RlZg==');
console.log(check.isValid, check.rawByteLength, check.reason);
```

## 2. Audit the full CSP header

Run [`auditCspPolicy`](/reference/core-csp-policy#auditCspPolicy) and inspect [`parseCspPolicy`](/reference/core-csp-policy#parseCspPolicy) output:

```ts
import { auditCspPolicy, parseCspPolicy } from '@monok-ui/core/csp-policy';

const strict = auditCspPolicy("default-src 'self'; script-src 'nonce-abc123' 'strict-dynamic'");
const risky = auditCspPolicy("default-src 'self'; script-src 'unsafe-inline' data:");
const directives = parseCspPolicy("default-src 'self'; default-src 'none'");
console.log(strict.isStrictSafe, risky.findings.map((f) => f.code), directives.length);
```
