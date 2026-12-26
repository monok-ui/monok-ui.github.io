import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsRepoRoot = path.resolve(__dirname, '..');
const docsDir = path.join(docsRepoRoot, 'docs');
const monokUiRoot = path.resolve(process.env.MONOK_UI_DIR ?? path.resolve(docsRepoRoot, '..', 'monok-ui'));
const urlListPath = path.join(docsRepoRoot, 'url-list.json');
const redirectsPath = path.join(docsRepoRoot, 'redirects.json');
const updateUrls = process.argv.includes('--update-urls');

interface ModuleSpec {
  id: string;
  dtsEntry: string;
  refPage: string;
  refRoute: string;
}

const COVERED_MODULES: ModuleSpec[] = [
  {
    id: '@monok-ui/core/kernel',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'kernel.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-kernel.md'),
    refRoute: '/reference/core-kernel',
  },
  {
    id: '@monok-ui/core/presence',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'primitives', 'presence.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-presence.md'),
    refRoute: '/reference/core-presence',
  },
  {
    id: '@monok-ui/core/input-group',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'input-group.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-input-group.md'),
    refRoute: '/reference/core-input-group',
  },
  {
    id: '@monok-ui/core/spinner',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'spinner.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-spinner.md'),
    refRoute: '/reference/core-spinner',
  },
  {
    id: '@monok-ui/core/button-group',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'button-group.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-button-group.md'),
    refRoute: '/reference/core-button-group',
  },
  {
    id: '@monok-ui/core/http-header',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'http-header.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-http-header.md'),
    refRoute: '/reference/core-http-header',
  },
  {
    id: '@monok-ui/core/etag',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'etag.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-etag.md'),
    refRoute: '/reference/core-etag',
  },
  {
    id: '@monok-ui/core/semver-2',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'semver-2.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-semver-2.md'),
    refRoute: '/reference/core-semver-2',
  },
  {
    id: '@monok-ui/core/json-pointer',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'json-pointer.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-json-pointer.md'),
    refRoute: '/reference/core-json-pointer',
  },
  {
    id: '@monok-ui/core/mime-type',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'mime-type.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-mime-type.md'),
    refRoute: '/reference/core-mime-type',
  },
  {
    id: '@monok-ui/core/drawer-mode',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'drawer-mode.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-drawer-mode.md'),
    refRoute: '/reference/core-drawer-mode',
  },
  {
    id: '@monok-ui/core/external-link-rel',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'external-link-rel.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-external-link-rel.md'),
    refRoute: '/reference/core-external-link-rel',
  },
  {
    id: '@monok-ui/core/base64-url',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'base64-url.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-base64-url.md'),
    refRoute: '/reference/core-base64-url',
  },
  {
    id: '@monok-ui/core/csp-nonce',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'csp-nonce.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-csp-nonce.md'),
    refRoute: '/reference/core-csp-nonce',
  },
  {
    id: '@monok-ui/core/number-field',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'number-field.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-number-field.md'),
    refRoute: '/reference/core-number-field',
  },
  {
    id: '@monok-ui/core/accept-language',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'accept-language.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-accept-language.md'),
    refRoute: '/reference/core-accept-language',
  },
  {
    id: '@monok-ui/core/fieldset',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'fieldset.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-fieldset.md'),
    refRoute: '/reference/core-fieldset',
  },
  {
    id: '@monok-ui/core/safe-origin',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'safe-origin.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-safe-origin.md'),
    refRoute: '/reference/core-safe-origin',
  },
  {
    id: '@monok-ui/core/separator',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'separator.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-separator.md'),
    refRoute: '/reference/core-separator',
  },
  {
    id: '@monok-ui/core/csp-policy',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'csp-policy.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-csp-policy.md'),
    refRoute: '/reference/core-csp-policy',
  },
  {
    id: '@monok-ui/core/progress-label',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'progress-label.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-progress-label.md'),
    refRoute: '/reference/core-progress-label',
  },
  {
    id: '@monok-ui/core/range-header',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'range-header.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-range-header.md'),
    refRoute: '/reference/core-range-header',
  },
  {
    id: '@monok-ui/core/kbd-chord',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'kbd-chord.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-kbd-chord.md'),
    refRoute: '/reference/core-kbd-chord',
  },
  {
    id: '@monok-ui/core/link-header',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'link-header.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-link-header.md'),
    refRoute: '/reference/core-link-header',
  },
  {
    id: '@monok-ui/core/skeleton-a11y',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'skeleton-a11y.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-skeleton-a11y.md'),
    refRoute: '/reference/core-skeleton-a11y',
  },
  {
    id: '@monok-ui/core/content-encoding',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'content-encoding.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-content-encoding.md'),
    refRoute: '/reference/core-content-encoding',
  },
  {
    id: '@monok-ui/core/highlight-match',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'highlight-match.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-highlight-match.md'),
    refRoute: '/reference/core-highlight-match',
  },
  {
    id: '@monok-ui/core/hsts-header',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'hsts-header.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-hsts-header.md'),
    refRoute: '/reference/core-hsts-header',
  },
  {
    id: '@monok-ui/core/vary-header',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'vary-header.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-vary-header.md'),
    refRoute: '/reference/core-vary-header',
  },
  {
    id: '@monok-ui/core/download-trigger',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'download-trigger.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-download-trigger.md'),
    refRoute: '/reference/core-download-trigger',
  },
  {
    id: '@monok-ui/core/http-status',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'http-status.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-http-status.md'),
    refRoute: '/reference/core-http-status',
  },
  {
    id: '@monok-ui/core/aspect-crop',
    dtsEntry: path.join(monokUiRoot, 'packages', 'core', 'dist', 'machines', 'aspect-crop.d.ts'),
    refPage: path.join(docsDir, 'reference', 'core-aspect-crop.md'),
    refRoute: '/reference/core-aspect-crop',
  },
  {
    id: '@monok-ui/tokens',
    dtsEntry: path.join(monokUiRoot, 'packages', 'tokens', 'dist', 'index.d.ts'),
    refPage: path.join(docsDir, 'reference', 'tokens.md'),
    refRoute: '/reference/tokens',
  },
  {
    id: '@monok-ui/dom',
    dtsEntry: path.join(monokUiRoot, 'packages', 'dom', 'dist', 'index.d.ts'),
    refPage: path.join(docsDir, 'reference', 'dom.md'),
    refRoute: '/reference/dom',
  },
  {
    id: '@monok-ui/registry-schema',
    dtsEntry: path.join(monokUiRoot, 'packages', 'registry-schema', 'dist', 'index.d.ts'),
    refPage: path.join(docsDir, 'reference', 'registry-schema.md'),
    refRoute: '/reference/registry-schema',
  },
  {
    id: '@monok-ui/cli',
    dtsEntry: path.join(monokUiRoot, 'packages', 'cli', 'dist', 'index.d.ts'),
    refPage: path.join(docsDir, 'reference', 'cli.md'),
    refRoute: '/reference/cli',
  },
  {
    id: '@monok-ui/mcp',
    dtsEntry: path.join(monokUiRoot, 'packages', 'mcp', 'dist', 'index.d.ts'),
    refPage: path.join(docsDir, 'reference', 'mcp.md'),
    refRoute: '/reference/mcp',
  },
];

const SKIP_LANGS = new Set([
  'sh', 'bash', 'powershell', 'console', 'text', 'output', 'pseudo',
  'json', 'yaml', 'yml', 'css', 'html', 'mermaid', 'vue', 'swift', 'kotlin', 'xml',
]);

interface CheckReport {
  name: string;
  passed: boolean;
  checked: number;
  errors: string[];
}

function walkMarkdown(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'public') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMarkdown(full));
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

function fileToRoute(filePath: string): string {
  const rel = path.relative(docsDir, filePath).replace(/\\/g, '/').replace(/\.md$/, '');
  if (rel === 'index') return '/';
  if (rel.endsWith('/index')) return '/' + rel.slice(0, -'/index'.length) + '/';
  return '/' + rel;
}

function slugify(raw: string): string {
  return raw
    .replace(/`([^`]+)`/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

function extractHeadings(md: string): { anchors: Set<string>; h2Entries: Array<{ text: string; anchor: string; startLine: number; endLine: number }> } {
  const lines = md.split(/\r?\n/);
  const anchors = new Set<string>();
  const h2s: Array<{ text: string; anchor: string; startLine: number; endLine: number }> = [];
  let inFence = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const level = m[1].length;
    let text = m[2];
    let customId: string | null = null;
    const idMatch = /\s*\{#([^}]+)\}\s*$/.exec(text);
    if (idMatch) {
      customId = idMatch[1].trim();
      text = text.slice(0, idMatch.index).trim();
    }
    const anchor = customId ?? slugify(text);
    anchors.add(anchor);
    if (level === 2 || level === 3) {
      h2s.push({ text, anchor, startLine: i, endLine: lines.length });
    }
  }

  for (let i = 0; i < h2s.length - 1; i++) {
    h2s[i].endLine = h2s[i + 1].startLine;
  }
  return { anchors, h2Entries: h2s };
}

function stripCodeFences(md: string): string {
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inFence = false;
  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      out.push('');
      continue;
    }
    out.push(inFence ? '' : line);
  }
  return out.join('\n');
}

function getRealExports(dtsPath: string): string[] {
  const prog = ts.createProgram([dtsPath], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
  });
  const sf = prog.getSourceFile(dtsPath);
  if (!sf) throw new Error(`Unable to load declaration file: ${dtsPath}`);
  const checker = prog.getTypeChecker();
  const sym = checker.getSymbolAtLocation(sf);
  if (!sym) return [];
  return checker.getExportsOfModule(sym).map((s) => s.getName()).sort();
}

function getCliCommands(): string[] {
  const binPath = path.join(monokUiRoot, 'packages', 'cli', 'src', 'bin.ts');
  const src = fs.readFileSync(binPath, 'utf8');
  const helpBlock = /Commands:\r?\n([\s\S]*?)`\);/.exec(src);
  if (!helpBlock) return [];
  const cmds: string[] = [];
  for (const line of helpBlock[1].split(/\r?\n/)) {
    const m = /^\s*monok\s+([a-z][a-z0-9-]*)\b/.exec(line);
    if (m) cmds.push(m[1]);
  }
  return [...new Set(cmds)].sort();
}

function getMcpTools(): string[] {
  const toolsPath = path.join(monokUiRoot, 'packages', 'mcp', 'dist', 'tools.d.ts');
  const src = fs.readFileSync(toolsPath, 'utf8');
  const matches = [...src.matchAll(/readonly name: "([a-z0-9_]+)"/g)].map((m) => m[1]);
  return [...new Set(matches)].sort();
}

function checkCoverage(): { report: CheckReport; exportMap: Map<string, string> } {
  const errors: string[] = [];
  let checked = 0;
  const exportMap = new Map<string, string>(); // exportName -> "/reference/<page>#<anchor>"

  for (const mod of COVERED_MODULES) {
    if (!fs.existsSync(mod.dtsEntry)) {
      errors.push(`Missing declaration file for ${mod.id}: ${mod.dtsEntry}`);
      continue;
    }
    const realExports = getRealExports(mod.dtsEntry);
    const md = fs.readFileSync(mod.refPage, 'utf8');
    const { h2Entries } = extractHeadings(md);

    const documented = h2Entries
      .map((e) => e.anchor)
      .filter((a) => !a.startsWith('cmd-') && !a.startsWith('tool-') && a !== 'cli-commands' && a !== 'mcp-tools');

    const realSet = new Set(realExports);
    const docSet = new Set(documented);

    for (const exp of realExports) {
      checked++;
      if (!docSet.has(exp)) {
        errors.push(`[${mod.id}] Missing Reference entry for public export "${exp}" in ${path.relative(docsRepoRoot, mod.refPage)}`);
      }
      exportMap.set(exp, `${mod.refRoute}#${exp}`);
    }

    for (const doc of documented) {
      if (!realSet.has(doc)) {
        errors.push(`[${mod.id}] Stale Reference entry "${doc}" in ${path.relative(docsRepoRoot, mod.refPage)} (not a public export)`);
      }
    }
  }

  // CLI commands coverage
  const realCmds = getCliCommands();
  const cliMd = fs.readFileSync(path.join(docsDir, 'reference', 'cli.md'), 'utf8');
  const cliDocCmds = [...extractHeadings(cliMd).anchors]
    .filter((a) => a.startsWith('cmd-'))
    .map((a) => a.slice('cmd-'.length));
  for (const c of realCmds) {
    checked++;
    if (!cliDocCmds.includes(c)) errors.push(`[@monok-ui/cli] Missing command entry "#cmd-${c}"`);
  }
  for (const c of cliDocCmds) {
    if (!realCmds.includes(c)) errors.push(`[@monok-ui/cli] Stale command entry "#cmd-${c}"`);
  }

  // MCP tools coverage
  const realTools = getMcpTools();
  const mcpMd = fs.readFileSync(path.join(docsDir, 'reference', 'mcp.md'), 'utf8');
  const mcpDocTools = [...extractHeadings(mcpMd).anchors]
    .filter((a) => a.startsWith('tool-'))
    .map((a) => a.slice('tool-'.length));
  for (const t of realTools) {
    checked++;
    if (!mcpDocTools.includes(t)) errors.push(`[@monok-ui/mcp] Missing tool entry "#tool-${t}"`);
  }
  for (const t of mcpDocTools) {
    if (!realTools.includes(t)) errors.push(`[@monok-ui/mcp] Stale tool entry "#tool-${t}"`);
  }

  return { report: { name: 'Coverage (bidirectional)', passed: errors.length === 0, checked, errors }, exportMap };
}

function checkExamples(mdFiles: string[]): CheckReport {
  const tmpDir = path.join(docsRepoRoot, '.tmp-verify');
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  const blocks: Array<{ file: string; line: number; outFile: string; isSignature: boolean }> = [];
  let idx = 0;

  for (const file of mdFiles) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const open = /^```([^\n]*)$/.exec(lines[i].trim());
      if (!open) continue;
      const rawInfo = open[1].trim();
      const tokens = rawInfo.split(/\s+/).filter(Boolean);
      const lang = (tokens[0] ?? '').toLowerCase();
      const isSignature = tokens.includes('signature');

      let j = i + 1;
      const body: string[] = [];
      while (j < lines.length && !/^```$/.test(lines[j].trim())) {
        body.push(lines[j]);
        j++;
      }

      if (lang && !SKIP_LANGS.has(lang) && ['ts', 'tsx', 'mts', 'js', 'jsx'].includes(lang)) {
        const ext = lang === 'tsx' || lang === 'jsx' ? '.tsx' : '.ts';
        const outFile = path.join(tmpDir, `ex_${idx++}${ext}`);
        let code = body.join('\n');
        // Ensure modules without import/export stay isolated (no global name collisions across examples)
        if (!/\b(import|export)\b/.test(code)) {
          code += '\nexport {};\n';
        }
        fs.writeFileSync(outFile, code + '\n', 'utf8');
        blocks.push({ file: path.relative(docsRepoRoot, file), line: i + 1, outFile, isSignature });
      }
      i = j;
    }
  }

  // Build tsconfig pointing directly at MONOK_UI_DIR declarations
  const monokRootPosix = monokUiRoot.replace(/\\/g, '/');
  const pathsMap: Record<string, string[]> = {
    '@monok-ui/core': [`${monokRootPosix}/packages/core/dist/index.d.ts`],
    '@monok-ui/core/kernel': [`${monokRootPosix}/packages/core/dist/kernel.d.ts`],
    '@monok-ui/core/presence': [`${monokRootPosix}/packages/core/dist/primitives/presence.d.ts`],
    '@monok-ui/core/input-group': [`${monokRootPosix}/packages/core/dist/machines/input-group.d.ts`],
    '@monok-ui/core/spinner': [`${monokRootPosix}/packages/core/dist/machines/spinner.d.ts`],
    '@monok-ui/core/button-group': [`${monokRootPosix}/packages/core/dist/machines/button-group.d.ts`],
    '@monok-ui/core/http-header': [`${monokRootPosix}/packages/core/dist/machines/http-header.d.ts`],
    '@monok-ui/core/etag': [`${monokRootPosix}/packages/core/dist/machines/etag.d.ts`],
    '@monok-ui/core/semver-2': [`${monokRootPosix}/packages/core/dist/machines/semver-2.d.ts`],
    '@monok-ui/core/json-pointer': [`${monokRootPosix}/packages/core/dist/machines/json-pointer.d.ts`],
    '@monok-ui/core/mime-type': [`${monokRootPosix}/packages/core/dist/machines/mime-type.d.ts`],
    '@monok-ui/core/drawer-mode': [`${monokRootPosix}/packages/core/dist/machines/drawer-mode.d.ts`],
    '@monok-ui/core/external-link-rel': [`${monokRootPosix}/packages/core/dist/machines/external-link-rel.d.ts`],
    '@monok-ui/core/base64-url': [`${monokRootPosix}/packages/core/dist/machines/base64-url.d.ts`],
    '@monok-ui/core/csp-nonce': [`${monokRootPosix}/packages/core/dist/machines/csp-nonce.d.ts`],
    '@monok-ui/core/number-field': [`${monokRootPosix}/packages/core/dist/machines/number-field.d.ts`],
    '@monok-ui/core/accept-language': [`${monokRootPosix}/packages/core/dist/machines/accept-language.d.ts`],
    '@monok-ui/core/fieldset': [`${monokRootPosix}/packages/core/dist/machines/fieldset.d.ts`],
    '@monok-ui/core/safe-origin': [`${monokRootPosix}/packages/core/dist/machines/safe-origin.d.ts`],
    '@monok-ui/core/separator': [`${monokRootPosix}/packages/core/dist/machines/separator.d.ts`],
    '@monok-ui/core/csp-policy': [`${monokRootPosix}/packages/core/dist/machines/csp-policy.d.ts`],
    '@monok-ui/core/progress-label': [`${monokRootPosix}/packages/core/dist/machines/progress-label.d.ts`],
    '@monok-ui/core/range-header': [`${monokRootPosix}/packages/core/dist/machines/range-header.d.ts`],
    '@monok-ui/core/kbd-chord': [`${monokRootPosix}/packages/core/dist/machines/kbd-chord.d.ts`],
    '@monok-ui/core/link-header': [`${monokRootPosix}/packages/core/dist/machines/link-header.d.ts`],
    '@monok-ui/core/*': [`${monokRootPosix}/packages/core/dist/machines/*.d.ts`, `${monokRootPosix}/packages/core/dist/*.d.ts`],
    '@monok-ui/tokens': [`${monokRootPosix}/packages/tokens/dist/index.d.ts`],
    '@monok-ui/dom': [`${monokRootPosix}/packages/dom/dist/index.d.ts`],
    '@monok-ui/registry-schema': [`${monokRootPosix}/packages/registry-schema/dist/index.d.ts`],
    '@monok-ui/cli': [`${monokRootPosix}/packages/cli/dist/index.d.ts`],
    '@monok-ui/mcp': [`${monokRootPosix}/packages/mcp/dist/index.d.ts`],
    '@monok-ui/react': [`${monokRootPosix}/packages/react/dist/index.d.ts`],
    '@monok-ui/vue': [`${monokRootPosix}/packages/vue/dist/index.d.ts`],
    '@monok-ui/angular': [`${monokRootPosix}/packages/angular/dist/index.d.ts`],
    '@monok-ui/react-native': [`${monokRootPosix}/packages/react-native/dist/index.d.ts`],
    '@monok-ui/mp': [`${monokRootPosix}/packages/mp/dist/index.d.ts`],
    '@monok-ui/mp/*': [`${monokRootPosix}/packages/mp/dist/*.d.ts`],
    '@monok-ui/wc': [`${monokRootPosix}/packages/wc/dist/index.d.ts`],
    '@monok-ui/wc/*': [`${monokRootPosix}/packages/wc/dist/*.d.ts`],
    '@monok-ui/design-sculpted-solid/rn': [`${monokRootPosix}/design-packs/sculpted-solid/dist/rn.d.ts`],
    '@monok-ui/styles/rn': [`${monokRootPosix}/packages/styles/dist/rn.d.ts`],
  };

  // Ambient declarations for CSS side-effect imports and external peer frameworks used in examples
  const ambientFile = path.join(tmpDir, 'ambient.d.ts');
  fs.writeFileSync(
    ambientFile,
    `declare module '*.css';\ndeclare module '@monok-ui/wc/button/register';\n`,
    'utf8',
  );

  // Use monok-ui's own node_modules for peer framework types (react, vue, @angular/core)
  const monokNm = path.join(monokUiRoot, 'node_modules').replace(/\\/g, '/');
  const tsconfigPath = path.join(tmpDir, 'tsconfig.json');
  fs.writeFileSync(
    tsconfigPath,
    JSON.stringify(
      {
        compilerOptions: {
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'bundler',
          jsx: 'react-jsx',
          strict: true,
          noEmit: true,
          skipLibCheck: true,
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
          experimentalDecorators: true,
          typeRoots: [
            path.join(docsRepoRoot, 'node_modules', '@types').replace(/\\/g, '/'),
            `${monokNm}/@types`,
          ],
          paths: {
            ...pathsMap,
            react: [`${monokNm}/@types/react/index.d.ts`],
            'react/jsx-runtime': [`${monokNm}/@types/react/jsx-runtime.d.ts`],
            vue: [`${monokNm}/vue/dist/vue.d.ts`],
            '@angular/core': [`${monokNm}/@angular/core/index.d.ts`],
          },
        },
        include: ['./*.ts', './*.tsx'],
      },
      null,
      2,
    ),
    'utf8',
  );

  const errors: string[] = [];
  const tscBin = path.join(docsRepoRoot, 'node_modules', 'typescript', 'bin', 'tsc');
  try {
    execFileSync(process.execPath, [tscBin, '-p', tsconfigPath], {
      cwd: tmpDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err: unknown) {
    const out = `${(err as { stdout?: string }).stdout ?? ''}\n${(err as { stderr?: string }).stderr ?? ''}`.trim();
    const byFile = new Map(blocks.map((b) => [path.basename(b.outFile), b]));
    for (const line of out.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const m = /^(ex_\d+\.tsx?)\((\d+),(\d+)\):\s*(.*)$/.exec(line.trim());
      if (m) {
        const meta = byFile.get(m[1]);
        if (meta) {
          errors.push(`${meta.file}:${meta.line + Number(m[2]) - 1} (${m[1]}:${m[2]}): ${m[4]}`);
          continue;
        }
      }
      errors.push(line);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  return { name: 'Examples (tsc --noEmit)', passed: errors.length === 0, checked: blocks.length, errors };
}

function checkCrossLinks(mdFiles: string[], exportMap: Map<string, string>): CheckReport {
  const errors: string[] = [];
  let checked = 0;

  // 1. Every inline-code mention of a covered public export in Learn/Guides/Quick Starts must link to Reference
  for (const file of mdFiles) {
    const route = fileToRoute(file);
    if (route.startsWith('/reference/') || route === '/') continue;
    const raw = stripCodeFences(fs.readFileSync(file, 'utf8'));
    const lines = raw.split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      // Mask markdown links [`foo`](/...) and HTML <a href="..."><code>foo</code></a>
      const line = lines[i]
        .replace(/\[`[^`]+`\]\([^)]+\)/g, '')
        .replace(/<a\s+[^>]*><code>[^<]+<\/code><\/a>/g, '')
        .replace(/^#{1,6}\s+.*$/, '');

      for (const m of line.matchAll(/`([A-Za-z_][A-Za-z0-9_]*)`/g)) {
        const ident = m[1];
        if (exportMap.has(ident)) {
          checked++;
          errors.push(
            `${path.relative(docsRepoRoot, file)}:${i + 1}: unlinked public export \`${ident}\` (expected link to ${exportMap.get(ident)})`,
          );
        }
      }
    }
  }

  // 2. Every Reference entry must contain at least one link to /learn/
  for (const mod of COVERED_MODULES) {
    const md = fs.readFileSync(mod.refPage, 'utf8');
    const lines = md.split(/\r?\n/);
    const { h2Entries } = extractHeadings(md);
    for (const entry of h2Entries) {
      if (entry.anchor === 'cli-commands' || entry.anchor === 'mcp-tools') continue;
      checked++;
      const section = lines.slice(entry.startLine, entry.endLine).join('\n');
      if (!/\]\(\/learn\//.test(section)) {
        errors.push(`${path.relative(docsRepoRoot, mod.refPage)}:${entry.startLine + 1}: entry "#${entry.anchor}" has no link to /learn/`);
      }
    }
  }

  return { name: 'Cross-links', passed: errors.length === 0, checked, errors };
}

function checkLinks(mdFiles: string[]): { report: CheckReport; routeAnchors: Map<string, Set<string>> } {
  const routeAnchors = new Map<string, Set<string>>();
  for (const file of mdFiles) {
    const route = fileToRoute(file);
    const { anchors } = extractHeadings(fs.readFileSync(file, 'utf8'));
    routeAnchors.set(route, anchors);
  }

  const errors: string[] = [];
  let checked = 0;

  for (const file of mdFiles) {
    const route = fileToRoute(file);
    const cleaned = stripCodeFences(fs.readFileSync(file, 'utf8'));
    const targets: string[] = [];

    for (const m of cleaned.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) targets.push(m[1]);
    for (const m of cleaned.matchAll(/href="([^"]+)"/g)) targets.push(m[1]);
    for (const m of cleaned.matchAll(/^\s*link:\s*(\/[^\s]+)\s*$/gm)) targets.push(m[1]);

    for (const rawTarget of targets) {
      if (/^(https?:|mailto:|data:)/.test(rawTarget)) continue;
      if (rawTarget.startsWith('/marketplace/')) continue;
      checked++;

      const [rawPath, hash] = rawTarget.split('#');
      const targetRoute = rawPath === '' ? route : rawPath;
      const normalized = targetRoute.length > 1 && targetRoute.endsWith('/') && !routeAnchors.has(targetRoute)
        ? targetRoute.slice(0, -1)
        : targetRoute;

      const anchorSet = routeAnchors.get(targetRoute) ?? routeAnchors.get(normalized);
      if (!anchorSet) {
        errors.push(`${path.relative(docsRepoRoot, file)}: broken internal link "${rawTarget}"`);
        continue;
      }
      if (hash && !anchorSet.has(hash)) {
        errors.push(`${path.relative(docsRepoRoot, file)}: broken anchor "#${hash}" on "${targetRoute}"`);
      }
    }
  }

  return { report: { name: 'Internal links & anchors', passed: errors.length === 0, checked, errors }, routeAnchors };
}

function checkRedirects(routeAnchors: Map<string, Set<string>>): CheckReport {
  const pages = [...routeAnchors.keys()].sort();
  const anchors: string[] = [];
  for (const [route, set] of [...routeAnchors.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    for (const a of [...set].sort()) {
      anchors.push(`${route}#${a}`);
    }
  }
  const current = { pages, anchors };

  if (updateUrls || !fs.existsSync(urlListPath)) {
    fs.writeFileSync(urlListPath, JSON.stringify(current, null, 2) + '\n', 'utf8');
    console.log(`[verify-docs] Wrote ${path.relative(docsRepoRoot, urlListPath)} (${pages.length} pages, ${anchors.length} anchors).`);
    return { name: 'URL list & redirects', passed: true, checked: pages.length + anchors.length, errors: [] };
  }

  const committed = JSON.parse(fs.readFileSync(urlListPath, 'utf8')) as { pages: string[]; anchors: string[] };
  const redirects = JSON.parse(fs.readFileSync(redirectsPath, 'utf8')) as { pages: Record<string, string>; anchors: Record<string, string> };
  const currentPages = new Set(pages);
  const currentAnchors = new Set(anchors);
  const errors: string[] = [];

  for (const p of committed.pages) {
    if (!currentPages.has(p) && !redirects.pages[p]) {
      errors.push(`Removed page "${p}" has no redirect in redirects.json`);
    }
  }
  for (const a of committed.anchors) {
    if (!currentAnchors.has(a) && !redirects.anchors[a]) {
      errors.push(`Removed anchor "${a}" has no alias in redirects.json`);
    }
  }

  return {
    name: 'URL list & redirects',
    passed: errors.length === 0,
    checked: committed.pages.length + committed.anchors.length,
    errors,
  };
}

function main(): void {
  const mdFiles = walkMarkdown(docsDir);
  const { report: coverage, exportMap } = checkCoverage();
  const examples = checkExamples(mdFiles);
  const crossLinks = checkCrossLinks(mdFiles, exportMap);
  const { report: links, routeAnchors } = checkLinks(mdFiles);
  const redirects = checkRedirects(routeAnchors);

  const reports = [examples, coverage, crossLinks, links, redirects];
  console.log('\nMonok UI Docs Automated Verification (perfect-docs)');
  console.log('===================================================');
  for (const r of reports) {
    const badge = r.passed ? 'PASS' : 'FAIL';
    console.log(`  [${badge}] ${r.name.padEnd(28)} ${r.checked} checked${r.errors.length ? `, ${r.errors.length} issue(s)` : ''}`);
    for (const e of r.errors) {
      console.log(`         - ${e}`);
    }
  }
  console.log('===================================================');
  const allPassed = reports.every((r) => r.passed);
  console.log(allPassed ? 'Overall: PASS' : 'Overall: FAIL');
  process.exit(allPassed ? 0 : 1);
}

main();
