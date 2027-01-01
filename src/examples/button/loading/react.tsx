import { useState } from 'react';
import { Button, Switch } from '@monok-ui/sculpted-solid/react';

export default function ButtonLoading() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
      <Switch label="Loading" checked={loading} onCheckedChange={setLoading} />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <Button loading={loading}>Export</Button>
        <Button loading={loading} loadingLabel="Exporting" variant="surface">
          Export
        </Button>
      </div>
    </div>
  );
}
