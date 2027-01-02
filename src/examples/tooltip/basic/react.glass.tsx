import { Button, Tooltip } from '@monok-ui/liquid-glass/react';
import { Share } from 'lucide-react';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Tooltip title="Share">
        <Button aria-label="Share" icon={<Share size={18} strokeWidth={1.6} aria-hidden />} />
      </Tooltip>
      <Tooltip title="Keeps a copy on this device" placement="bottom">
        <Button>Save</Button>
      </Tooltip>
    </div>
  );
}
