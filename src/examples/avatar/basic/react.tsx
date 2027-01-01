import { Avatar } from '@monok-ui/sculpted-solid/react';

export default function AvatarBasic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Grace Hopper" src="/avatar.svg" />
      <Avatar name="Alan Turing" size="lg" />
    </div>
  );
}
