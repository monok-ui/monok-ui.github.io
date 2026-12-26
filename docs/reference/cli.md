# `@monok-ui/cli`

Declarative registry CLI (`monok`) and programmatic helpers for initializing, inspecting, validating, installing, and diffing Monok UI artifacts.

Learn more in [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## CLI Commands

### `monok init` {#cmd-init}

```sh
monok init --framework <fw> --platform <plat> [--design <pack>] [--cwd <dir>]
```

Writes `monok.json` using [`initProject`](/reference/cli#initProject). Fails with exit code `1` if `--framework` or `--platform` is omitted.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

### `monok doctor` {#cmd-doctor}

```sh
monok doctor [--cwd <dir>] [--registry <dir>] [--json]
```

Checks `monok.json`, `monok.lock`, Node version, and registry reachability via [`doctorProject`](/reference/cli#doctorProject). Exits `1` when any check fails.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

### `monok list` {#cmd-list}

```sh
monok list [--framework <fw>] [--design <pack>] [--kind <k>] [--json] [--registry <dir>]
```

Lists registry items matching optional filters via [`searchRegistry`](/reference/cli#searchRegistry).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

### `monok search` {#cmd-search}

```sh
monok search <query> [--framework <fw>] [--design <pack>] [--kind <k>] [--json] [--registry <dir>]
```

Ranks matching artifacts by keyword and metadata using [`searchRegistry`](/reference/cli#searchRegistry).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

### `monok validate` {#cmd-validate}

```sh
monok validate <manifestPath>
```

Validates a single manifest file with [`validateManifestFile`](/reference/cli#validateManifestFile). Exits `1` with field-level errors on invalid input.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

### `monok inspect` {#cmd-inspect}

```sh
monok inspect <id> [--registry <dir>]
```

Prints the full manifest metadata, targets, and verification tier using [`inspectComponent`](/reference/cli#inspectComponent).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

### `monok add` {#cmd-add}

```sh
monok add <id> --framework <fw> --platform <plat> [--renderer <r>] [--dry-run] [--yes] [--cwd <dir>] [--registry <dir>]
```

Computes the impact plan and installs artifact files (updating `monok.lock`) via [`addComponent`](/reference/cli#addComponent). Pass `--dry-run` to preview without writing files.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

### `monok status` {#cmd-status}

```sh
monok status [--cwd <dir>]
```

Checks every file in `monok.lock` against its SHA-256 hash using [`getProjectStatus`](/reference/cli#getProjectStatus).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

### `monok diff` {#cmd-diff}

```sh
monok diff [--cwd <dir>]
```

Reports modified or missing files compared to `monok.lock` using [`diffProject`](/reference/cli#diffProject).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

### `monok stats` {#cmd-stats}

```sh
monok stats [--registry <dir>] [--json]
```

Prints totals grouped by kind, design pack, target, and maturity via [`getRegistryStats`](/reference/cli#getRegistryStats).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `runCli` {#runCli}

```ts signature
export declare function runCli(argv?: string[]): number;
```

Executes the `monok` CLI command router against `argv` (defaults to `process.argv.slice(2)`) and returns the numeric exit code (`0` or `1`).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `sha256Buffer` {#sha256Buffer}

```ts signature
export declare function sha256Buffer(data: Buffer): string;
```

Returns the lowercase hexadecimal SHA-256 digest of a raw `Buffer`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `sha256String` {#sha256String}

```ts signature
export declare function sha256String(text: string): string;
```

Returns the lowercase hexadecimal SHA-256 digest of a UTF-8 string.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `resolveDefaultRegistryDir` {#resolveDefaultRegistryDir}

```ts signature
export declare function resolveDefaultRegistryDir(cwd?: string): string;
```

Resolves the `registry/` directory relative to `cwd` or ancestor workspace folders. Throws if no registry directory can be located.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `loadRegistryIndex` {#loadRegistryIndex}

```ts signature
import type { RegistryIndex } from '@monok-ui/registry-schema';
export declare function loadRegistryIndex(registryDir: string): RegistryIndex;
```

Reads and validates `index.json` inside `registryDir`. Throws if missing or invalid.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `loadManifestFromRegistry` {#loadManifestFromRegistry}

```ts signature
import type { MonokManifest, VerificationRecord, VerificationTier } from '@monok-ui/registry-schema';
export declare function loadManifestFromRegistry(registryDir: string, id: string): {
  manifest: MonokManifest;
  highestTier: VerificationTier;
  verifications: VerificationRecord[];
};
```

Loads the full manifest, highest verification tier, and matching records for `id`. Throws if `id` is not registered.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `resolveContainedPath` {#resolveContainedPath}

```ts signature
export declare function resolveContainedPath(baseDir: string, relativePath: string, label: string): string;
```

Resolves `relativePath` safely inside `baseDir` and throws if path traversal attempts to escape `baseDir`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ValidateCommandResult` {#ValidateCommandResult}

```ts signature
import type { MonokManifest, ValidationIssue } from '@monok-ui/registry-schema';
export interface ValidateCommandResult {
  ok: boolean;
  manifestPath: string;
  manifest?: MonokManifest;
  errors: ValidationIssue[];
}
```

Result returned by [`validateManifestFile`](/reference/cli#validateManifestFile).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `validateManifestFile` {#validateManifestFile}

```ts signature
import type { ValidateCommandResult } from '@monok-ui/cli';
export declare function validateManifestFile(manifestPath: string): ValidateCommandResult;
```

Parses JSON from `manifestPath` and validates it against the manifest schema. Reports parse and schema issues inside `errors`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `SearchRegistryOptions` {#SearchRegistryOptions}

```ts signature
import type { TargetFramework } from '@monok-ui/registry-schema';
export interface SearchRegistryOptions {
  query?: string;
  framework?: TargetFramework;
  design?: string;
  kind?: string;
  registryDir?: string;
}
```

Filter options passed to [`searchRegistry`](/reference/cli#searchRegistry).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `searchRegistry` {#searchRegistry}

```ts signature
import type { SearchRegistryOptions } from '@monok-ui/cli';
import type { RegistryIndexItem } from '@monok-ui/registry-schema';
export declare function searchRegistry(options?: SearchRegistryOptions): {
  total: number;
  items: RegistryIndexItem[];
  formatted: string;
};
```

Searches and ranks catalog items from `registry/index.json` matching `options`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `InitProjectOptions` {#InitProjectOptions}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface InitProjectOptions {
  framework: TargetFramework;
  platform: TargetPlatform;
  defaultDesignPack?: string;
  cwd?: string;
}
```

Options accepted by [`initProject`](/reference/cli#initProject).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `initProject` {#initProject}

```ts signature
import type { InitProjectOptions } from '@monok-ui/cli';
export declare function initProject(options: InitProjectOptions): {
  configPath: string;
  config: {
    schemaVersion: '1';
    framework: 'react' | 'vue' | 'angular' | 'uni-app' | 'react-native' | 'wc' | 'swift' | 'kotlin' | 'css';
    platform: 'web' | 'h5' | 'mp-weixin-webview' | 'mp-weixin-skyline' | 'mp-alipay' | 'app-vue-ios' | 'app-vue-android' | 'ios' | 'android';
    defaultDesignPack: string;
    paths: { uniModules?: string | undefined; components: string; styles: string };
  };
  formatted: string;
};
```

Creates `monok.json` inside `options.cwd` (defaults to `process.cwd()`) and returns the written config path and formatted summary.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `DoctorCheck` {#DoctorCheck}

```ts signature
export interface DoctorCheck {
  name: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}
```

Single diagnostic check emitted by [`doctorProject`](/reference/cli#doctorProject).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `doctorProject` {#doctorProject}

```ts signature
import type { DoctorCheck } from '@monok-ui/cli';
export declare function doctorProject(options?: { cwd?: string; registryDir?: string }): {
  ok: boolean;
  checks: DoctorCheck[];
  formatted: string;
};
```

Audits project configuration, lockfile validity, Node runtime, and registry index availability.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `InspectCommandResult` {#InspectCommandResult}

```ts signature
import type { MonokManifest, VerificationRecord, VerificationTier } from '@monok-ui/registry-schema';
export interface InspectCommandResult {
  manifest: MonokManifest;
  highestTier: VerificationTier;
  verifications: VerificationRecord[];
  formatted: string;
}
```

Output returned by [`inspectComponent`](/reference/cli#inspectComponent).

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `inspectComponent` {#inspectComponent}

```ts signature
import type { InspectCommandResult } from '@monok-ui/cli';
export declare function inspectComponent(id: string, options?: { registryDir?: string }): InspectCommandResult;
```

Loads manifest metadata, implementations, and verification records for `id` with formatted CLI output.

Learn: [Registry & AI Layer](/learn/registry-and-ai#verification-record).

## `PlanAddOptions` {#PlanAddOptions}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface PlanAddOptions {
  framework: TargetFramework;
  platform: TargetPlatform;
  renderer?: string;
  registryDir?: string;
  cwd?: string;
}
```

Target selection options shared by [`planAdd`](/reference/cli#planAdd) and [`addComponent`](/reference/cli#addComponent).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `InstallImpactPlan` {#InstallImpactPlan}

```ts signature
import type { ManifestImplementation, VerificationTier } from '@monok-ui/registry-schema';
export interface InstallImpactPlan {
  id: string;
  name: string;
  version: string;
  license: 'MIT';
  verificationTier: VerificationTier;
  contractVersion?: string;
  implementation: ManifestImplementation;
  files: Array<{ source: string; target: string; sha256?: string }>;
  packageRef?: { name: string; version: string; subpath?: string };
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  requiresNativeRebuild: boolean;
  nativeCapabilities: { required: string[]; optional: string[]; fallback?: string };
  formatted: string;
}
```

Preview payload listing exact files, dependencies, native rebuild flag, and fallback semantics before writing files.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `planAdd` {#planAdd}

```ts signature
import type { InstallImpactPlan, PlanAddOptions } from '@monok-ui/cli';
export declare function planAdd(id: string, options: PlanAddOptions): InstallImpactPlan;
```

Computes an [`InstallImpactPlan`](/reference/cli#InstallImpactPlan) without writing files. Throws if no implementation matches `options`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `AddComponentOptions` {#AddComponentOptions}

```ts signature
import type { PlanAddOptions } from '@monok-ui/cli';
export interface AddComponentOptions extends PlanAddOptions {
  dryRun?: boolean;
  yes?: boolean;
}
```

Options passed to [`addComponent`](/reference/cli#addComponent).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `AddComponentResult` {#AddComponentResult}

```ts signature
import type { InstallImpactPlan } from '@monok-ui/cli';
export interface AddComponentResult {
  plan: InstallImpactPlan;
  dryRun: boolean;
  writtenFiles: string[];
  lockfilePath: string;
}
```

Result returned by [`addComponent`](/reference/cli#addComponent).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `addComponent` {#addComponent}

```ts signature
import type { AddComponentOptions, AddComponentResult } from '@monok-ui/cli';
export declare function addComponent(id: string, options: AddComponentOptions): AddComponentResult;
```

Copies source files (unless `dryRun` is `true`) and updates `monok.lock` with SHA-256 digests.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `FileStatusState` {#FileStatusState}

```ts signature
export type FileStatusState = 'clean' | 'modified' | 'missing';
```

Integrity status computed by comparing disk contents with `monok.lock`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `FileStatusItem` {#FileStatusItem}

```ts signature
import type { FileStatusState } from '@monok-ui/cli';
export interface FileStatusItem {
  artifactId: string;
  version: string;
  file: string;
  state: FileStatusState;
  expectedSha256: string;
  actualSha256?: string;
}
```

Per-file integrity entry returned inside [`ProjectStatusResult`](/reference/cli#ProjectStatusResult).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `ProjectStatusResult` {#ProjectStatusResult}

```ts signature
import type { FileStatusItem } from '@monok-ui/cli';
export interface ProjectStatusResult {
  lockfileFound: boolean;
  entriesCount: number;
  files: FileStatusItem[];
  hasModifications: boolean;
  formatted: string;
}
```

Aggregated lockfile verification summary returned by [`getProjectStatus`](/reference/cli#getProjectStatus).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `getProjectStatus` {#getProjectStatus}

```ts signature
import type { ProjectStatusResult } from '@monok-ui/cli';
export declare function getProjectStatus(options?: { cwd?: string }): ProjectStatusResult;
```

Hashes every installed file tracked in `monok.lock` and flags modified or missing files.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `ProjectDiffResult` {#ProjectDiffResult}

```ts signature
import type { FileStatusItem, ProjectStatusResult } from '@monok-ui/cli';
export interface ProjectDiffResult extends ProjectStatusResult {
  changedFiles: FileStatusItem[];
}
```

Extended status summary returned by [`diffProject`](/reference/cli#diffProject) containing only modified or missing files.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `diffProject` {#diffProject}

```ts signature
import type { ProjectDiffResult } from '@monok-ui/cli';
export declare function diffProject(options?: { cwd?: string }): ProjectDiffResult;
```

Returns files whose on-disk SHA-256 differs from `monok.lock`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `RegistryStatsResult` {#RegistryStatsResult}

```ts signature
export interface RegistryStatsResult {
  totalArtifacts: number;
  totalImplementations: number;
  communityTemplates: number;
  byKind: Record<string, number>;
  byDesignPack: Record<string, number>;
  byTarget: Record<string, number>;
  byMaturity: Record<string, number>;
  formatted: string;
}
```

Registry breakdown returned by [`getRegistryStats`](/reference/cli#getRegistryStats).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `getRegistryStats` {#getRegistryStats}

```ts signature
import type { RegistryStatsResult } from '@monok-ui/cli';
export declare function getRegistryStats(options?: {
  registryDir?: string;
  cwd?: string;
}): RegistryStatsResult;
```

Computes totals and distributions across `registry/index.json` by kind, design pack, target, and maturity.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).
