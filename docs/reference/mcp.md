# `@monok-ui/mcp`

Read-only JSON-RPC 2.0 stdio MCP server and `llms.txt` generator backed directly by `registry/index.json`.

Learn more in [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## MCP Tools

### `search_components` {#tool-search_components}

```json
{
  "query": "button",
  "framework": "react",
  "platform": "web",
  "design": "sculpted-solid",
  "verifiedOnly": true
}
```

Searches the registry by keyword, framework, platform, design pack, maturity, or verification tier via [`RegistryStore`](/reference/mcp#RegistryStore)`.searchComponents`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

### `get_component_manifest` {#tool-get_component_manifest}

```json
{
  "id": "@monok/solid-button"
}
```

Returns the full manifest, AI metadata, implementations, and verification records for `id`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

### `plan_install` {#tool-plan_install}

```json
{
  "id": "@monok/solid-button",
  "framework": "react",
  "platform": "web"
}
```

Previews files, dependencies, native rebuild requirements, missing capabilities, and fallbacks before running `monok add`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

### `validate_manifest` {#tool-validate_manifest}

```json
{
  "manifest": { "schemaVersion": "1" }
}
```

Validates a candidate manifest object against `@monok-ui/registry-schema`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

### `compare_design_packs` {#tool-compare_design_packs}

```json
{}
```

Summarizes all registered Design Packs with artifact counts and covered frameworks.

Learn: [Tokens & Design Packs](/learn/tokens-and-design-packs#presets).

## `MCP_TOOL_DEFINITIONS` {#MCP_TOOL_DEFINITIONS}

```ts signature
export declare const MCP_TOOL_DEFINITIONS: readonly [
  { readonly name: 'search_components'; readonly description: string; readonly inputSchema: Record<string, unknown> },
  { readonly name: 'get_component_manifest'; readonly description: string; readonly inputSchema: Record<string, unknown> },
  { readonly name: 'plan_install'; readonly description: string; readonly inputSchema: Record<string, unknown> },
  { readonly name: 'validate_manifest'; readonly description: string; readonly inputSchema: Record<string, unknown> },
  { readonly name: 'compare_design_packs'; readonly description: string; readonly inputSchema: Record<string, unknown> },
];
```

Tuple of all 5 read-only tool definitions advertised on `tools/list`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `SearchComponentsArgs` {#SearchComponentsArgs}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface SearchComponentsArgs {
  query?: string;
  framework?: TargetFramework;
  platform?: TargetPlatform;
  design?: string;
  maturity?: 'experimental' | 'preview' | 'stable' | 'deprecated';
  verifiedOnly?: boolean;
}
```

Input schema for [`search_components`](/reference/mcp#tool-search_components).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `SearchComponentsResult` {#SearchComponentsResult}

```ts signature
import type { TargetFramework, TargetPlatform, VerificationTier } from '@monok-ui/registry-schema';
export interface SearchComponentsResult {
  total: number;
  items: Array<{
    id: string;
    name: string;
    version: string;
    kind: string;
    designPack?: string;
    verificationTier: VerificationTier;
    summary: string;
    useWhen: string[];
    avoidWhen: string[];
    matchingTargets: Array<{
      id: string;
      framework: TargetFramework;
      platform: TargetPlatform;
      renderer?: string;
      distribution: string;
      maturity: string;
      requiresNativeRebuild?: boolean;
    }>;
  }>;
}
```

Ranked search payload returned by [`RegistryStore`](/reference/mcp#RegistryStore)`.searchComponents`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `GetComponentManifestArgs` {#GetComponentManifestArgs}

```ts signature
export interface GetComponentManifestArgs {
  id: string;
  version?: string;
}
```

Input schema for [`get_component_manifest`](/reference/mcp#tool-get_component_manifest).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `GetComponentManifestResult` {#GetComponentManifestResult}

```ts signature
import type { MonokManifest, VerificationRecord, VerificationTier } from '@monok-ui/registry-schema';
export interface GetComponentManifestResult {
  manifest: MonokManifest;
  verificationTier: VerificationTier;
  verifications: VerificationRecord[];
}
```

Result returned by [`RegistryStore`](/reference/mcp#RegistryStore)`.getComponentManifest`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `PlanInstallArgs` {#PlanInstallArgs}

```ts signature
import type { TargetFramework, TargetPlatform } from '@monok-ui/registry-schema';
export interface PlanInstallArgs {
  id: string;
  framework: TargetFramework;
  platform: TargetPlatform;
  renderer?: string;
  capabilities?: string[];
}
```

Input schema for [`plan_install`](/reference/mcp#tool-plan_install).

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `PlanInstallResult` {#PlanInstallResult}

```ts signature
import type {
  ManifestImplementation,
  TargetFramework,
  TargetPlatform,
  VerificationTier,
} from '@monok-ui/registry-schema';
export interface PlanInstallResult {
  supported: boolean;
  id: string;
  version: string;
  license: 'MIT';
  verificationTier: VerificationTier;
  implementation?: ManifestImplementation;
  files: Array<{ source: string; target: string; sha256?: string }>;
  packageRef?: { name: string; version: string; subpath?: string };
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  requiresNativeRebuild: boolean;
  missingRequiredCapabilities: string[];
  missingOptionalCapabilities: string[];
  fallback?: string;
  supportedAlternatives?: Array<{
    id: string;
    framework: TargetFramework;
    platform: TargetPlatform;
    renderer?: string;
    maturity: string;
  }>;
  installCommand?: string;
}
```

Dry-run installation preview returned by [`RegistryStore`](/reference/mcp#RegistryStore)`.planInstall`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#lockfile).

## `ValidateManifestArgs` {#ValidateManifestArgs}

```ts signature
export interface ValidateManifestArgs {
  manifest: unknown;
}
```

Input schema for [`validate_manifest`](/reference/mcp#tool-validate_manifest).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `ValidateManifestToolResult` {#ValidateManifestToolResult}

```ts signature
import type { ValidationIssue } from '@monok-ui/registry-schema';
export interface ValidateManifestToolResult {
  valid: boolean;
  errors: ValidationIssue[];
}
```

Result returned by [`RegistryStore`](/reference/mcp#RegistryStore)`.validateManifestInput`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `RegistryStore` {#RegistryStore}

```ts signature
import type {
  GetComponentManifestArgs,
  GetComponentManifestResult,
  PlanInstallArgs,
  PlanInstallResult,
  SearchComponentsArgs,
  SearchComponentsResult,
  ValidateManifestArgs,
  ValidateManifestToolResult,
} from '@monok-ui/mcp';
import type { RegistryIndex } from '@monok-ui/registry-schema';
export declare class RegistryStore {
  readonly registryDir: string;
  constructor(registryDir: string);
  loadIndex(): RegistryIndex;
  searchComponents(args?: SearchComponentsArgs): SearchComponentsResult;
  getComponentManifest(args: GetComponentManifestArgs): GetComponentManifestResult;
  planInstall(args: PlanInstallArgs): PlanInstallResult;
  validateManifestInput(args: ValidateManifestArgs): ValidateManifestToolResult;
  compareDesignPacks(): {
    total: number;
    packs: { designPack: string; artifactCount: number; frameworks: string[]; packManifestIds: string[] }[];
  };
}
```

Read-only loader and query facade backing the MCP tools. Validates manifest paths safely inside `registryDir`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `generateLlmsTxt` {#generateLlmsTxt}

```ts signature
import type { RegistryIndex } from '@monok-ui/registry-schema';
export declare function generateLlmsTxt(index: RegistryIndex): string;
```

Renders the compact `registry/llms.txt` discovery file from a [`RegistryIndex`](/reference/registry-schema#RegistryIndex).

Learn: [Registry & AI Layer](/learn/registry-and-ai#registry).

## `JsonRpcRequest` {#JsonRpcRequest}

```ts signature
export interface JsonRpcRequest {
  jsonrpc: '2.0';
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}
```

Incoming JSON-RPC 2.0 request frame parsed by [`createMcpMessageHandler`](/reference/mcp#createMcpMessageHandler).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `JsonRpcResponse` {#JsonRpcResponse}

```ts signature
export interface JsonRpcResponse {
  jsonrpc: '2.0';
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}
```

Outgoing JSON-RPC 2.0 response frame returned by [`createMcpMessageHandler`](/reference/mcp#createMcpMessageHandler).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `McpServerOptions` {#McpServerOptions}

```ts signature
export interface McpServerOptions {
  registryDir: string;
  serverName?: string;
  serverVersion?: string;
}
```

Configuration accepted by [`createMcpMessageHandler`](/reference/mcp#createMcpMessageHandler) and [`startStdioServer`](/reference/mcp#startStdioServer).

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `createMcpMessageHandler` {#createMcpMessageHandler}

```ts signature
import type { JsonRpcRequest, JsonRpcResponse, McpServerOptions } from '@monok-ui/mcp';
export declare function createMcpMessageHandler(
  options: McpServerOptions,
): (msg: JsonRpcRequest) => JsonRpcResponse | null;
```

Returns a pure message dispatcher handling `initialize`, `tools/list`, and `tools/call` without spawning stdio streams. Returns `null` for notifications lacking an `id`.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## `startStdioServer` {#startStdioServer}

```ts signature
import type readline from 'node:readline';
import type { McpServerOptions } from '@monok-ui/mcp';
export declare function startStdioServer(
  options: McpServerOptions,
  input?: NodeJS.ReadableStream,
  output?: NodeJS.WritableStream,
): readline.Interface;
```

Starts the line-delimited JSON-RPC 2.0 stdio transport attached to `process.stdin` and `process.stdout` by default.

Learn: [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).
