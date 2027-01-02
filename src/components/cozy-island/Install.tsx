import { useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { Button } from '@monok-ui/cozy-island/react';

/** The command that installs the style, to copy. */
export function Install({ command }: { command: string }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(command).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    });
  };
  return (
    <div className="ci-install">
      <code>{command}</code>
      <Button size="small" icon={done ? <CheckIcon size={15} aria-hidden /> : <CopyIcon size={15} aria-hidden />} onClick={copy}>
        {done ? 'Copied' : 'Copy'}
      </Button>
      <small>
        Not on npm yet. <a href="/start/">Build it from source</a>.
      </small>
    </div>
  );
}
