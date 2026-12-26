# CLI Quick Start

Initialize a [Registry](/learn/registry-and-ai#registry) project, inspect an [Artifact](/learn/architecture#domain-entities), and install its source payload with a SHA-256 [Lockfile](/learn/registry-and-ai#lockfile).

## 1. Install or run the CLI

Run the CLI from the monorepo workspace or after installing `@monok-ui/cli`:

```sh
pnpm --filter @monok-ui/cli exec monok help
```

## 2. Create `monok.json`

Write a project configuration for your target framework, platform, and default [Design Pack](/learn/tokens-and-design-packs#design-pack):

```sh
monok init --framework react --platform web --design sculpted-solid
```

See the [`init`](/reference/cli#cmd-init) command entry for every flag.

## 3. Search and inspect an Artifact

Rank matching [Components](/learn/architecture#domain-entities) and review target support, dependencies, and [Verification Records](/learn/registry-and-ai#verification-record):

```sh
monok search button --framework react --json
monok inspect @monok/solid-button
```

## 4. Preview and install

Run a dry run before writing files, then apply the install and update `monok.lock`:

```sh
monok add @monok/solid-button --framework react --platform web --dry-run
monok add @monok/solid-button --framework react --platform web --yes
```

## 5. Verify local integrity

Check every installed file against the recorded SHA-256 digest using [`status`](/reference/cli#cmd-status) or [`diff`](/reference/cli#cmd-diff):

```sh
monok doctor
monok status
```

## Complete programmatic example

```ts
import { initProject, searchRegistry, addComponent } from '@monok-ui/cli';

const init = initProject({
  framework: 'react',
  platform: 'web',
  defaultDesignPack: 'sculpted-solid',
  cwd: './my-app',
});

const matches = searchRegistry({ query: 'button', framework: 'react' });
const result = addComponent('@monok/solid-button', {
  framework: 'react',
  platform: 'web',
  cwd: './my-app',
  dryRun: true,
});

console.log(init.configPath, matches.total, result.plan.verificationTier);
```

See [`initProject`](/reference/cli#initProject), [`searchRegistry`](/reference/cli#searchRegistry), and [`addComponent`](/reference/cli#addComponent).
