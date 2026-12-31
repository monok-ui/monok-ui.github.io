/** Compiles the uni-app examples for the browser into `public/uni-app`. `pnpm run generate` writes their pages. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const project = path.join(root, 'uni-app');
const output = path.join(root, 'public/uni-app');

if (!fs.existsSync(path.join(project, 'node_modules'))) {
  console.error('Run `pnpm install --ignore-workspace` in uni-app first.');
  process.exit(1);
}
fs.rmSync(output, { recursive: true, force: true });
const cli = path.join(project, 'node_modules/@dcloudio/vite-plugin-uni/bin/uni.js');
const result = spawnSync(process.execPath, [cli, 'build'], {
  cwd: project,
  env: { ...process.env, UNI_OUTPUT_DIR: output },
  encoding: 'utf8',
});
if (result.status !== 0 || !fs.existsSync(path.join(output, 'index.html'))) {
  console.error(result.stdout, result.stderr);
  process.exit(1);
}
const pages = JSON.parse(fs.readFileSync(path.join(project, 'src/pages.json'), 'utf8')).pages.length;
console.log(`Compiled ${pages} uni-app examples for the browser.`);
