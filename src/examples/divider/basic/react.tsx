import { StarIcon } from 'lucide-react';
import { Divider } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 20, width: '100%', maxWidth: 360 }}>
      <Divider type="dashed-brown" />
      <Divider type="hairline" />
      <Divider type="ocean-wave" />
      <Divider icon={<StarIcon size={20} aria-hidden />} iconSize={20} iconGap={12} />
    </div>
  );
}
