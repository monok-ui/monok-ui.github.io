import { useState } from 'react';
import { PlusIcon, Trash2Icon } from 'lucide-react';
import { Button } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1200);
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', width: '100%', maxWidth: 360 }}>
      <Button type="primary" loading={saving} onClick={handleSave}>
        {saving ? 'Saving...' : 'Save'}
      </Button>
      <Button icon={<PlusIcon size={16} aria-hidden />}>Add note</Button>
      <Button type="dashed">Draft</Button>
      <Button danger icon={<Trash2Icon size={16} aria-hidden />} aria-label="Delete item" />
    </div>
  );
}
