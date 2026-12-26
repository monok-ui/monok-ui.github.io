# `@monok-ui/core/semver-2`

Strict zero-DOM SemVer 2.0.0 parser and precedence comparator rejecting trailing `-`/`+` and empty prerelease or build identifiers.

Learn more in [Native Services](/learn/native-services#monok-native-core).

## `ParsedSemver2` {#ParsedSemver2}

```ts signature
export interface ParsedSemver2 {
  readonly major: number;
  readonly minor: number;
  readonly patch: number;
  readonly core: string;
  readonly prerelease: readonly string[];
  readonly build: string | null;
  readonly isPrerelease: boolean;
}
```

Normalized parse result returned by [`parseSemver2`](/reference/core-semver-2#parseSemver2).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `parseSemver2` {#parseSemver2}

```ts signature
import type { ParsedSemver2 } from '@monok-ui/core/semver-2';
export declare function parseSemver2(raw: string): ParsedSemver2 | null;
```

Parses `raw` (accepting optional leading `v`/`V`) into a [`ParsedSemver2`](/reference/core-semver-2#ParsedSemver2). Returns `null` on non-integer core parts, trailing `-`/`+`, or empty prerelease/build identifiers (`1.2.3+build..1`, `1.2.3+build.`, `1.2.3+.build`).

Learn: [Native Services](/learn/native-services#monok-native-core).

## `compareSemver2` {#compareSemver2}

```ts signature
export declare function compareSemver2(lhs: string, rhs: string): -1 | 0 | 1 | null;
```

Compares two SemVer 2.0.0 strings by core, then prerelease rules (numeric `<` non-numeric), ignoring `+build` metadata. Returns `null` if either input is invalid.

Learn: [Native Services](/learn/native-services#monok-native-core).
