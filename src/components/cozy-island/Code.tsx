import { CodeBlock } from '@monok-ui/cozy-island/react';

/** The file of an example, in the style's own code block. */
export const Code = ({ code }: { code: string }) => <CodeBlock code={code} language="tsx" />;
