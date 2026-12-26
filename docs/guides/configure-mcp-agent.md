# Configure an MCP agent

Wire an AI coding assistant to `@monok-ui/mcp`, generate `registry/llms.txt`, and install the official Agent Skills.

Assumes [Registry & AI Layer](/learn/registry-and-ai#cli-and-mcp).

## 1. Build `@monok-ui/mcp`

```sh
pnpm --filter @monok-ui/mcp run build
```

## 2. Point your MCP client at the stdio server

```json
{
  "mcpServers": {
    "monok-ui": {
      "command": "node",
      "args": ["/path/to/monok-ui/packages/mcp/dist/server.js", "--registry", "/path/to/monok-ui/registry"]
    }
  }
}
```

Or embed [`startStdioServer`](/reference/mcp#startStdioServer) inside a Node tool wrapper:

```ts
import { startStdioServer } from '@monok-ui/mcp';

startStdioServer({
  registryDir: './registry',
  serverName: 'monok-ui',
  serverVersion: '0.1.0',
});
```

## 3. Generate `llms.txt`

Pass a loaded [`RegistryIndex`](/reference/registry-schema#RegistryIndex) to [`generateLlmsTxt`](/reference/mcp#generateLlmsTxt):

```ts
import { loadRegistryIndex } from '@monok-ui/cli';
import { generateLlmsTxt } from '@monok-ui/mcp';

const index = loadRegistryIndex('./registry');
const llmsTxt = generateLlmsTxt(index);
console.log(llmsTxt.slice(0, 120));
```

## 4. Install Agent Skills

Copy `skills/monok-use/SKILL.md` and `skills/monok-author/SKILL.md` into your agent's skills directory so the assistant follows [`plan_install`](/reference/mcp#tool-plan_install) and [`validate_manifest`](/reference/mcp#tool-validate_manifest) before editing code.
