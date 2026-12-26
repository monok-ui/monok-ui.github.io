# Submit a community Component

Validate a MIT `monok.manifest.json`, record SHA-256 file hashes, rebuild the [Registry](/learn/registry-and-ai#registry) index, and verify it passes the CLI checks.

Assumes [Architecture & Entities](/learn/architecture#domain-entities) and [Registry & AI Layer](/learn/registry-and-ai#registry).

## 1. Author a valid manifest

Create `registry/manifests/<name>.manifest.json` matching [`MonokManifest`](/reference/registry-schema#MonokManifest). Include `license: "MIT"`, a non-empty `ai` block ([`ManifestAiMetadata`](/reference/registry-schema#ManifestAiMetadata)), and safe relative paths ([`isSafeRelativePath`](/reference/registry-schema#isSafeRelativePath)).

```ts
import { validateManifest, type MonokManifest } from '@monok-ui/registry-schema';

const manifest: MonokManifest = {
  schemaVersion: '1',
  id: '@community/status-banner',
  name: 'StatusBanner',
  version: '0.1.0',
  kind: 'component',
  license: 'MIT',
  author: 'your-handle',
  designPack: 'sculpted-solid',
  ai: {
    summary: 'Compact incident banner displaying service state and optional retry action.',
    useWhen: ['Surfacing degraded API health or maintenance windows.'],
    avoidWhen: ['Blocking modal confirmation flows.'],
  },
  implementations: [
    {
      id: 'react-web',
      target: { framework: 'react', platform: 'web' },
      distribution: 'source',
      maturity: 'preview',
      files: [
        {
          source: 'registry/sources/status-banner/react-web/StatusBanner.tsx',
          target: 'components/monok/StatusBanner.tsx',
        },
      ],
    },
  ],
};

const result = validateManifest(manifest, { strictLicense: true });
console.log(result.ok);
```

## 2. Validate from the CLI

Run [`validate`](/reference/cli#cmd-validate) on the manifest file:

```sh
pnpm exec tsx packages/cli/src/bin.ts validate registry/manifests/status-banner.manifest.json
```

## 3. Refresh index and run gates

```sh
pnpm run build:registry
pnpm run verify
```

Open a pull request against `monok-ui/monok-ui`. CI validates every manifest and computes hashes automatically.
