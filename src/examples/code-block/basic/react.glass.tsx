import { CodeBlock } from '@monok-ui/liquid-glass/react';

const code = `export function lowTide(levels: Level[]) {
  return levels.reduce((low, next) =>
    next.height < low.height ? next : low);
}`;

export default function Example() {
  return <CodeBlock code={code} language="ts" title="tides.ts" style={{ width: '100%', maxWidth: 420 }} />;
}
