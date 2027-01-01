import { useState } from 'react';
import { ActionSheet, Button } from '@monok-ui/sculpted-solid/react';

export default function ActionSheetBasic() {
  const [choice, setChoice] = useState('None yet');

  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <ActionSheet
        trigger={<Button variant="surface">Share note</Button>}
        title="Meeting notes"
        description="Choose what to do with this copy."
        onSelect={(id) => setChoice(id)}
        items={[
          { id: 'copy-link', label: 'Copy link' },
          { id: 'duplicate', label: 'Duplicate' },
          { id: 'delete', label: 'Delete note', destructive: true },
        ]}
      />
      <span style={{ fontSize: 13 }}>Last choice: {choice}</span>
    </div>
  );
}
