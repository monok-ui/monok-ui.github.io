import { useState } from 'react';
import { Button, Drawer, Input } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Open filters
      </Button>
      <Drawer
        open={open}
        title="Filters"
        placement="right"
        width="min(340px, 100vw)"
        onClose={() => setOpen(false)}
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              Apply
            </Button>
          </div>
        }
      >
        <div style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span>Keyword</span>
            <Input placeholder="Search recipes..." />
          </label>
          <p style={{ margin: 0 }}>Changes take effect when you click Apply.</p>
        </div>
      </Drawer>
    </>
  );
}
