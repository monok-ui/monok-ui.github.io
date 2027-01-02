import { useState } from 'react';
import { Button } from '@monok-ui/liquid-glass/react';
import { Plus } from 'lucide-react';

export default function Example() {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button size="lg">Cancel</Button>
      <Button
        size="lg"
        variant="filled"
        loading={saving}
        onClick={save}
      >
        Continue
      </Button>
      <Button size="lg" aria-label="Add" icon={<Plus />} />
    </div>
  );
}
