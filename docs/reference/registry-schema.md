# `@monok-ui/registry-schema`

Strict TypeScript protocol schemas and zero-DOM runtime validators for manifests, verification records, project configs, lockfiles, and registry indexes.

Learn more in [Registry & AI Layer](/learn/registry-and-ai#registry).

## `REGISTRY_SCHEMA_VERSION` {#REGISTRY_SCHEMA_VERSION}

```ts signature
export declare const REGISTRY_SCHEMA_VERSION: '1';
```

Current schema protocol version string required on all manifests, configs, lockfiles, verification records, and indexes.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ARTIFACT_KINDS` {#ARTIFACT_KINDS}

```ts signature
export declare const ARTIFACT_KINDS: readonly ['component', 'design-pack', 'behavior-contract', 'native-service'];
```

Allowed values for [`ArtifactKind`](/reference/registry-schema#ArtifactKind).

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `ArtifactKind` {#ArtifactKind}

```ts signature
import type { ARTIFACT_KINDS } from '@monok-ui/registry-schema';
export type ArtifactKind = (typeof ARTIFACT_KINDS)[number];
```

Artifact classification recorded in [`MonokManifest`](/reference/registry-schema#MonokManifest) and [`RegistryIndexItem`](/reference/registry-schema#RegistryIndexItem).

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `TARGET_FRAMEWORKS` {#TARGET_FRAMEWORKS}

```ts signature
export declare const TARGET_FRAMEWORKS: readonly ['react', 'vue', 'angular', 'uni-app', 'react-native', 'wc', 'swift', 'kotlin', 'css'];
```

Allowed framework identifiers for [`TargetFramework`](/reference/registry-schema#TargetFramework).

Learn: [Architecture & Entities](/learn/architecture#two-tier-targets).

## `TargetFramework` {#TargetFramework}

```ts signature
import type { TARGET_FRAMEWORKS } from '@monok-ui/registry-schema';
export type TargetFramework = (typeof TARGET_FRAMEWORKS)[number];
```

Union of supported framework keys inside [`ImplementationTarget`](/reference/registry-schema#ImplementationTarget).

Learn: [Architecture & Entities](/learn/architecture#two-tier-targets).

## `TARGET_PLATFORMS` {#TARGET_PLATFORMS}

```ts signature
export declare const TARGET_PLATFORMS: readonly ['web', 'h5', 'mp-weixin-webview', 'mp-weixin-skyline', 'mp-alipay', 'app-vue-ios', 'app-vue-android', 'ios', 'android'];
```

Allowed platform identifiers for [`TargetPlatform`](/reference/registry-schema#TargetPlatform).

Learn: [Architecture & Entities](/learn/architecture#two-tier-targets).

## `TargetPlatform` {#TargetPlatform}

```ts signature
import type { TARGET_PLATFORMS } from '@monok-ui/registry-schema';
export type TargetPlatform = (typeof TARGET_PLATFORMS)[number];
```

Union of explicit runtime targets, distinguishing WeChat WebView vs Skyline and App-Vue iOS vs Android.

Learn: [Architecture & Entities](/learn/architecture#two-tier-targets).

## `DISTRIBUTION_KINDS` {#DISTRIBUTION_KINDS}

```ts signature
export declare const DISTRIBUTION_KINDS: readonly ['source', 'package', 'uni-module'];
```

Allowed payload delivery formats for [`DistributionKind`](/reference/registry-schema#DistributionKind).

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `DistributionKind` {#DistributionKind}

```ts signature
import type { DISTRIBUTION_KINDS } from '@monok-ui/registry-schema';
export type DistributionKind = (typeof DISTRIBUTION_KINDS)[number];
```

Union defining whether an [Implementation](/learn/architecture#domain-entities) installs source files, references an npm micro-package, or copies a `uni_modules` plugin.

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `MATURITY_LEVELS` {#MATURITY_LEVELS}

```ts signature
export declare const MATURITY_LEVELS: readonly ['experimental', 'preview', 'stable', 'deprecated'];
```

Allowed maturity values for [`MaturityLevel`](/reference/registry-schema#MaturityLevel).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `MaturityLevel` {#MaturityLevel}

```ts signature
import type { MATURITY_LEVELS } from '@monok-ui/registry-schema';
export type MaturityLevel = (typeof MATURITY_LEVELS)[number];
```

Lifecycle maturity stage reported on each implementation.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `VERIFICATION_TIERS` {#VERIFICATION_TIERS}

```ts signature
export declare const VERIFICATION_TIERS: readonly ['community', 'verified', 'curated', 'official'];
```

Allowed verification tiers ordered from lowest to highest trust.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `VerificationTier` {#VerificationTier}

```ts signature
import type { VERIFICATION_TIERS } from '@monok-ui/registry-schema';
export type VerificationTier = (typeof VERIFICATION_TIERS)[number];
```

Trust tier assigned by an independent [`VerificationRecord`](/reference/registry-schema#VerificationRecord).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `CHECK_STATUSES` {#CHECK_STATUSES}

```ts signature
export declare const CHECK_STATUSES: readonly ['pass', 'fail', 'skip'];
```

Allowed outcome strings for [`CheckStatus`](/reference/registry-schema#CheckStatus).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `CheckStatus` {#CheckStatus}

```ts signature
import type { CHECK_STATUSES } from '@monok-ui/registry-schema';
export type CheckStatus = (typeof CHECK_STATUSES)[number];
```

Outcome stored inside [`VerificationCheckResult`](/reference/registry-schema#VerificationCheckResult).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `BehaviorContractRef` {#BehaviorContractRef}

```ts signature
export interface BehaviorContractRef {
  id: string;
  version: string;
}
```

Versioned reference linking a component manifest to a [Behavior Contract](/learn/architecture#domain-entities).

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `ManifestAiMetadata` {#ManifestAiMetadata}

```ts signature
export interface ManifestAiMetadata {
  summary: string;
  useWhen: string[];
  avoidWhen: string[];
  composition?: string[];
}
```

Mandatory AI guidance block inside every [`MonokManifest`](/reference/registry-schema#MonokManifest).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ImplementationTarget` {#ImplementationTarget}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface ImplementationTarget {
  framework: TargetFramework;
  platform: TargetPlatform;
  renderer?: string;
}
```

Target matrix tuple identifying one framework, platform, and optional renderer (for example `reanimated`).

Learn: [Architecture & Entities](/learn/architecture#two-tier-targets).

## `ManifestFileEntry` {#ManifestFileEntry}

```ts signature
export interface ManifestFileEntry {
  source: string;
  target: string;
  sha256?: string;
}
```

Source-to-destination file mapping with an optional SHA-256 integrity digest. Both paths must satisfy [`isSafeRelativePath`](/reference/registry-schema#isSafeRelativePath).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `ManifestPackageRef` {#ManifestPackageRef}

```ts signature
export interface ManifestPackageRef {
  name: string;
  version: string;
  subpath?: string;
}
```

npm package pointer used when `distribution` is `'package'`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `NativeCapabilitiesSpec` {#NativeCapabilitiesSpec}

```ts signature
export interface NativeCapabilitiesSpec {
  required?: string[];
  optional?: string[];
  requiresNativeRebuild?: boolean;
  fallback?: string;
}
```

Native capability requirements, rebuild flag, and graded fallback semantics declared by an implementation.

Learn: [Native Services](/learn/native-services#bridges).

## `ManifestImplementation` {#ManifestImplementation}

```ts signature
import type {
  DistributionKind,
  ImplementationTarget,
  ManifestFileEntry,
  ManifestPackageRef,
  MaturityLevel,
  NativeCapabilitiesSpec,
} from '@monok-ui/registry-schema';
export interface ManifestImplementation {
  id: string;
  target: ImplementationTarget;
  distribution: DistributionKind;
  maturity: MaturityLevel;
  files?: ManifestFileEntry[];
  package?: ManifestPackageRef;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  nativeCapabilities?: NativeCapabilitiesSpec;
  features?: string[];
}
```

Concrete `(Component × Design Pack × Target)` payload definition inside a [`MonokManifest`](/reference/registry-schema#MonokManifest).

Learn: [Architecture & Entities](/learn/architecture#domain-entities).

## `MonokManifest` {#MonokManifest}

```ts signature
import type {
  ArtifactKind,
  BehaviorContractRef,
  ManifestAiMetadata,
  ManifestImplementation,
} from '@monok-ui/registry-schema';
export interface MonokManifest {
  schemaVersion: '1';
  id: string;
  name: string;
  version: string;
  kind: ArtifactKind;
  license: 'MIT';
  author: string;
  repository?: string;
  behaviorContract?: BehaviorContractRef;
  designPack?: string;
  ai: ManifestAiMetadata;
  implementations: ManifestImplementation[];
}
```

Top-level declarative manifest stored at `registry/manifests/<name>.manifest.json`. Validated by [`validateManifest`](/reference/registry-schema#validateManifest).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `VerificationCheckResult` {#VerificationCheckResult}

```ts signature
import type { CheckStatus } from '@monok-ui/registry-schema';
export interface VerificationCheckResult {
  status: CheckStatus;
  detail?: string;
}
```

Single named verification check result inside a [`VerificationRecord`](/reference/registry-schema#VerificationRecord).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `VerificationRecord` {#VerificationRecord}

```ts signature
import type {
  ImplementationTarget,
  VerificationCheckResult,
  VerificationTier,
} from '@monok-ui/registry-schema';
export interface VerificationRecord {
  schemaVersion: '1';
  artifactId: string;
  version: string;
  integrity: string;
  target: ImplementationTarget;
  environment: string;
  tier: VerificationTier;
  verifiedAt: string;
  checks: Record<string, VerificationCheckResult>;
}
```

Independent verification evidence bound to an exact artifact version, SHA-256 integrity hash, and target environment.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `MonokProjectConfig` {#MonokProjectConfig}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface MonokProjectConfig {
  schemaVersion: '1';
  framework: TargetFramework;
  platform: TargetPlatform;
  renderer?: string;
  defaultDesignPack?: string;
  registry?: string;
  paths: { components: string; styles?: string; uniModules?: string };
  capabilities?: string[];
}
```

Shape of `monok.json` created in consumer repositories by `monok init`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `LockfileFileRecord` {#LockfileFileRecord}

```ts signature
export interface LockfileFileRecord {
  sha256: string;
}
```

Recorded SHA-256 digest for one installed file inside [`MonokLockEntry`](/reference/registry-schema#MonokLockEntry).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `MonokLockEntry` {#MonokLockEntry}

```ts signature
import type {
  DistributionKind,
  ImplementationTarget,
  LockfileFileRecord,
} from '@monok-ui/registry-schema';
export interface MonokLockEntry {
  id: string;
  implementationId: string;
  version: string;
  installedAt: string;
  target: ImplementationTarget;
  contractVersion?: string;
  distribution: DistributionKind;
  integrity: string;
  files: Record<string, LockfileFileRecord>;
}
```

Per-artifact installation entry tracked in `monok.lock`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `MonokLockfile` {#MonokLockfile}

```ts signature
import type { MonokLockEntry } from '@monok-ui/registry-schema';
export interface MonokLockfile {
  schemaVersion: '1';
  entries: Record<string, MonokLockEntry>;
}
```

Top-level `monok.lock` schema validated by [`validateLockfile`](/reference/registry-schema#validateLockfile).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `RegistryImplementationSummary` {#RegistryImplementationSummary}

```ts signature
import type { DistributionKind, ImplementationTarget, MaturityLevel } from '@monok-ui/registry-schema';
export interface RegistryImplementationSummary {
  id: string;
  target: ImplementationTarget;
  distribution: DistributionKind;
  maturity: MaturityLevel;
  requiresNativeRebuild?: boolean;
  fallback?: string;
}
```

Compact target summary emitted inside [`RegistryIndexItem`](/reference/registry-schema#RegistryIndexItem).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `RegistryVerificationSummary` {#RegistryVerificationSummary}

```ts signature
import type { VerificationTier } from '@monok-ui/registry-schema';
export interface RegistryVerificationSummary {
  highestTier: VerificationTier;
  records: string[];
}
```

Highest verified trust tier and associated record paths summarized for fast marketplace filtering.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `RegistryIndexItem` {#RegistryIndexItem}

```ts signature
import type {
  ArtifactKind,
  BehaviorContractRef,
  ManifestAiMetadata,
  RegistryImplementationSummary,
  RegistryVerificationSummary,
} from '@monok-ui/registry-schema';
export interface RegistryIndexItem {
  id: string;
  name: string;
  version: string;
  kind: ArtifactKind;
  license: 'MIT';
  author: string;
  designPack?: string;
  behaviorContract?: BehaviorContractRef;
  manifestPath: string;
  ai: ManifestAiMetadata;
  implementations: RegistryImplementationSummary[];
  verification: RegistryVerificationSummary;
}
```

Single catalog entry stored in `registry/index.json`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `RegistryIndex` {#RegistryIndex}

```ts signature
import type { RegistryIndexItem } from '@monok-ui/registry-schema';
export interface RegistryIndex {
  schemaVersion: '1';
  generatedAt: string;
  items: RegistryIndexItem[];
}
```

Generated catalog index read by the static marketplace website, CLI, and MCP server.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ValidationIssue` {#ValidationIssue}

```ts signature
export interface ValidationIssue {
  path: string;
  message: string;
}
```

Single structured schema violation with its dot/bracket field `path` and human-readable `message`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ValidationResult` {#ValidationResult}

```ts signature
import type { ValidationIssue } from '@monok-ui/registry-schema';
export type ValidationResult<T> =
  | { ok: true; value: T; errors: [] }
  | { ok: false; errors: ValidationIssue[] };
```

Discriminated union returned by every validator in `@monok-ui/registry-schema`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ValidateManifestOptions` {#ValidateManifestOptions}

```ts signature
export interface ValidateManifestOptions {
  strictLicense?: boolean;
}
```

Options passed to [`validateManifest`](/reference/registry-schema#validateManifest). When `strictLicense` is `true` (default), non-MIT licenses fail validation.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `isSafeRelativePath` {#isSafeRelativePath}

```ts signature
export declare function isSafeRelativePath(filePath: string): boolean;
```

Returns `true` only for normalized relative POSIX-style paths that do not escape the workspace root via `..`, drive letters, absolute slashes, or null bytes.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `validateManifest` {#validateManifest}

```ts signature
import type { MonokManifest, ValidateManifestOptions, ValidationResult } from '@monok-ui/registry-schema';
export declare function validateManifest(
  input: unknown,
  options?: ValidateManifestOptions,
): ValidationResult<MonokManifest>;
```

Validates an unknown value against [`MonokManifest`](/reference/registry-schema#MonokManifest), checking schema version, MIT license, mandatory `ai` metadata, target enums, safe paths, and zero install scripts. Never throws.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `validateVerificationRecord` {#validateVerificationRecord}

```ts signature
import type { ValidationResult, VerificationRecord } from '@monok-ui/registry-schema';
export declare function validateVerificationRecord(input: unknown): ValidationResult<VerificationRecord>;
```

Validates an independent [`VerificationRecord`](/reference/registry-schema#VerificationRecord) object.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `validateProjectConfig` {#validateProjectConfig}

```ts signature
import type { MonokProjectConfig, ValidationResult } from '@monok-ui/registry-schema';
export declare function validateProjectConfig(input: unknown): ValidationResult<MonokProjectConfig>;
```

Validates a `monok.json` configuration object against [`MonokProjectConfig`](/reference/registry-schema#MonokProjectConfig).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `validateLockfile` {#validateLockfile}

```ts signature
import type { MonokLockfile, ValidationResult } from '@monok-ui/registry-schema';
export declare function validateLockfile(input: unknown): ValidationResult<MonokLockfile>;
```

Validates a `monok.lock` object against [`MonokLockfile`](/reference/registry-schema#MonokLockfile).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `validateRegistryIndex` {#validateRegistryIndex}

```ts signature
import type { RegistryIndex, ValidationResult } from '@monok-ui/registry-schema';
export declare function validateRegistryIndex(input: unknown): ValidationResult<RegistryIndex>;
```

Validates a generated `registry/index.json` payload against [`RegistryIndex`](/reference/registry-schema#RegistryIndex).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).
