/** Checks the documents about this repository: files, links and commands they name exist, and none grows too long. */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const library = path.resolve(root, '../monok-ui');
/** The documents that exist, and how many words each may have. */
const limits: Record<string, number> = { 'AGENTS.md': 500, 'CLAUDE.md': 50, 'README.md': 450, 'GLOSSARY.md': 250 };
const problems: string[] = [];

const scriptsOf = (folder: string) => {
  const file = path.join(folder, 'package.json');
  return fs.existsSync(file) ? Object.keys((JSON.parse(fs.readFileSync(file, 'utf8')) as { scripts?: object }).scripts ?? {}) : [];
};
const own = scriptsOf(root);
const theirs = scriptsOf(library);

for (const file of fs.readdirSync(root)) {
  if (file.endsWith('.md') && !(file in limits)) problems.push(`${file}: not on the list in scripts/check-docs.ts. Extend an existing document`);
}
for (const [file, limit] of Object.entries(limits)) {
  if (!fs.existsSync(path.join(root, file))) {
    problems.push(`${file}: missing`);
    continue;
  }
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > limit) problems.push(`${file}: ${words} words, the limit is ${limit}`);

  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const at = `${file}:${index + 1}`;
    const named = [...line.matchAll(/`((?:\.\.\/)?(?:monok-ui|src|scripts|tests|public|\.github)(?:\/[\w./-]*)?|[\w-]+\.mjs)`/g)].map((match) => match[1]!);
    const linked = [...line.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)].map((match) => match[1]!).filter((target) => !/^\w+:/.test(target));
    for (const target of [...named, ...linked]) {
      const full = target.startsWith('monok-ui') ? path.resolve(root, '..', target) : path.resolve(root, target);
      if (!fs.existsSync(full)) problems.push(`${at} names ${target}, which does not exist`);
    }
    const available = /\.\.\/monok-ui\s/.test(line) ? theirs : own;
    for (const match of line.matchAll(/pnpm run ([\w:-]+)/g)) {
      if (!available.includes(match[1]!)) problems.push(`${at} names the command ${match[1]}, which does not exist`);
    }
  }
}

if (problems.length > 0) {
  console.error(`${problems.length} problem(s):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`${Object.keys(limits).length} documents checked.`);
