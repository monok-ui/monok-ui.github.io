# AI / MCP Quick Start

Connect an AI coding agent to the read-only stdio JSON-RPC 2.0 server in `@monok-ui/mcp` so the agent queries real [Registry](/learn/registry-and-ai#registry) metadata before generating code.

## 1. Run the stdio server

```sh
pnpm --filter @monok-ui/mcp exec monok-mcp --registry ./registry
```

## 2. Register the MCP server in your client

```json
{
  "mcpServers": {
    "monok-ui": {
      "command": "node",
      "args": ["packages/mcp/dist/server.js", "--registry", "registry"]
    }
  }
}
```

## 3. Call the exposed tools

The server exposes 5 read-only tools defined in [`MCP_TOOL_DEFINITIONS`](/reference/mcp#MCP_TOOL_DEFINITIONS):

- [`search_components`](/reference/mcp#tool-search_components)
- [`get_component_manifest`](/reference/mcp#tool-get_component_manifest)
- [`plan_install`](/reference/mcp#tool-plan_install)
- [`validate_manifest`](/reference/mcp#tool-validate_manifest)
- [`compare_design_packs`](/reference/mcp#tool-compare_design_packs)

## 4. Programmatic test call

```ts
import { createMcpMessageHandler } from '@monok-ui/mcp';

const handle = createMcpMessageHandler({ registryDir: './registry' });
const response = handle({
  jsonrpc: '2.0',
  id: 1,
  method: 'tools/list',
});

console.log(response?.result);
```

See [Configuring an MCP agent](/guides/configure-mcp-agent) for Agent Skills (`monok-use`, `monok-author`) and `llms.txt` generation.
