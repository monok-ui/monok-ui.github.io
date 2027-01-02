import { Button, Cursor, Input } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 320 }}>
      <Cursor forceAll={false}>
        <div style={{ display: 'grid', gap: 10, padding: 16 }}>
          <span>Move the pointer over this area, then over the button and field.</span>
          <Input aria-label="Note" placeholder="Keeps the text cursor" />
          <div>
            <Button type="primary">Keeps the pointer</Button>
          </div>
        </div>
      </Cursor>
      <Cursor type="raindrop">
        <div style={{ padding: 16 }}>Raindrop cursor across the whole box.</div>
      </Cursor>
    </div>
  );
}
