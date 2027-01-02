import { useState } from 'react';
import { CodeBlock } from '@monok-ui/cozy-island/react';

const SNIPPET = `export function greet(name: string) {
  return \`Hello, \${name}!\`;
}`;

export default function Example() {
  const [copied, setCopied] = useState(false);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 460 }}>
      <CodeBlock code={SNIPPET} onCopy={() => setCopied(true)} />
      {copied && <span style={{ fontSize: 13 }}>Snippet copied to clipboard.</span>}
    </div>
  );
}
