import { Card } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 320 }}>
      <Card color="app-yellow" pattern="app-yellow">
        <div style={{ display: 'grid', gap: 4 }}>
          <strong>Morning checklist</strong>
          <span>Water the herbs and start the kettle.</span>
        </div>
      </Card>
      <Card type="dashed" hoverable>
        <div style={{ display: 'grid', gap: 4 }}>
          <strong>Saved note</strong>
          <span>Hover to lift this card.</span>
        </div>
      </Card>
    </div>
  );
}
