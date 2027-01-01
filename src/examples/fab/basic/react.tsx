import { useState } from 'react';
import { Fab } from '@monok-ui/sculpted-solid/react';

const noteIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 2.5h6l2.5 2.5v8.5H4z" />
    <path d="M10 2.5V5h2.5" />
  </svg>
);

const photoIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="12" height="10" rx="2" />
    <circle cx="5.5" cy="6.5" r="1" />
    <path d="m2.5 11.5 3.5-3 2.5 2 2-1.5 3 2.5" />
  </svg>
);

export default function FabBasic() {
  const [last, setLast] = useState('None yet');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end', minHeight: 150 }}>
      <Fab label="New draft" extended position={null} onPress={() => setLast('New draft')} />
      <Fab
        label="Create"
        position={null}
        items={[
          { id: 'note', label: 'Note', icon: noteIcon, onSelect: () => setLast('Note') },
          { id: 'photo', label: 'Photo', icon: photoIcon, onSelect: () => setLast('Photo') },
        ]}
      />
      <span style={{ fontSize: 13 }}>Last action: {last}</span>
    </div>
  );
}
