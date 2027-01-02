import { BellIcon, MailIcon } from 'lucide-react';
import { Badge, Button } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge count={128} overflowCount={99} aria-label="99+ unread alerts">
        <Button aria-label="Open alerts">
          <BellIcon size={18} aria-hidden />
        </Button>
      </Badge>
      <Badge dot color="app-orange">
        <Button aria-label="Open messages">
          <MailIcon size={18} aria-hidden />
        </Button>
      </Badge>
      <Badge count={5} color="app-green" size="small" aria-label="5 new replies" />
    </div>
  );
}
