import { UserIcon } from 'lucide-react';
import { Avatar, AvatarGroup } from '@monok-ui/cozy-island/react';

const PORTRAIT =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#d9edf7"/><circle cx="32" cy="24" r="12" fill="#4f86a8"/><path d="M12 58c4-14 36-14 40 0" fill="#4f86a8"/></svg>'
  );

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, width: '100%', maxWidth: 360 }}>
      <Avatar src={PORTRAIT} alt="Alex Rivera" />
      <Avatar>AR</Avatar>
      <Avatar shape="square" icon={<UserIcon size={20} aria-hidden />} />
      <AvatarGroup maxCount={3} size="small">
        <Avatar src={PORTRAIT} alt="Member 1" />
        <Avatar>BL</Avatar>
        <Avatar>CM</Avatar>
        <Avatar>DK</Avatar>
        <Avatar>EF</Avatar>
      </AvatarGroup>
    </div>
  );
}
