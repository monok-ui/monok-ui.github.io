# `@monok-ui/core/csp-policy`

Zero-DOM W3C Content Security Policy Level 3 directive parser and strict-safety auditor. Rejects CRLF/NUL characters, applies first-directive-wins deduplication, and flags `'unsafe-inline'`, `'unsafe-eval'`, wildcard `*`, `data:` script sources, duplicate directives, and missing `default-src`. Mirrors `MonokCspPolicyService` (#44).

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `CspDirective` {#CspDirective}

```ts signature
export interface CspDirective {
  readonly name: string;
  readonly values: readonly string[];
}
```

Parsed directive entry returned by [`parseCspPolicy`](/reference/core-csp-policy#parseCspPolicy).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `CspAuditFinding` {#CspAuditFinding}

```ts signature
export interface CspAuditFinding {
  readonly code:
    | 'unsafe-inline-script'
    | 'unsafe-eval-script'
    | 'wildcard-script'
    | 'data-script'
    | 'duplicate-directive'
    | 'missing-default-src';
  readonly directive: string;
}
```

Single violation entry included inside [`CspAuditReport`](/reference/core-csp-policy#CspAuditReport).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `CspAuditReport` {#CspAuditReport}

```ts signature
import type { CspAuditFinding, CspDirective } from '@monok-ui/core/csp-policy';
export interface CspAuditReport {
  readonly directives: readonly CspDirective[];
  readonly findings: readonly CspAuditFinding[];
  readonly isStrictSafe: boolean;
}
```

Structured result returned by [`auditCspPolicy`](/reference/core-csp-policy#auditCspPolicy).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseCspPolicy` {#parseCspPolicy}

```ts signature
import type { CspDirective } from '@monok-ui/core/csp-policy';
export declare function parseCspPolicy(header: string | null | undefined): CspDirective[];
```

Parses semicolon-delimited CSP directives while ignoring duplicates after the first occurrence per W3C CSP Level 3 Section 2.2.1.

Learn: [Native Services](/learn/native-services#monok-native-core).

## `auditCspPolicy` {#auditCspPolicy}

```ts signature
import type { CspAuditReport } from '@monok-ui/core/csp-policy';
export declare function auditCspPolicy(header: string | null | undefined): CspAuditReport;
```

Evaluates a CSP header string and returns parsed directives, security findings, and `isStrictSafe`.

Learn: [Native Services](/learn/native-services#monok-native-core).
