import { useState } from 'react';
import { Button, Input, Modal } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Weekend hike');

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        Edit list
      </Button>
      <Modal
        open={open}
        title="Rename list"
        width="min(420px, calc(100vw - 32px))"
        typewriter={false}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        footer={
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="primary" onClick={() => setOpen(false)}>
              Save
            </Button>
          </div>
        }
      >
        <label style={{ display: 'grid', gap: 6 }}>
          <span>List name</span>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      </Modal>
    </>
  );
}
