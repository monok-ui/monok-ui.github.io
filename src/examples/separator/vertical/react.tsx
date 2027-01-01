import { Separator } from '@monok-ui/sculpted-solid/react';

export default function SeparatorVertical() {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <span>12 photos</span>
      <Separator orientation="vertical" />
      <span>3 videos</span>
    </div>
  );
}
