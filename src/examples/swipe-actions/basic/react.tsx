import { useState } from 'react';
import { SwipeActions } from '@monok-ui/sculpted-solid/react';

export default function SwipeActionsBasic() {
  const [last, setLast] = useState('Swipe the row left or right');

  return (
    <div style={{ display: 'grid', gap: 12, width: '100%' }}>
      <div role="list" aria-label="Messages" style={{ borderRadius: 16, overflow: 'hidden' }}>
        <div role="listitem">
          <SwipeActions
            leading={[{ id: 'pin', label: 'Pin', onAction: () => setLast('Pinned') }]}
            trailing={[
              { id: 'archive', label: 'Archive', onAction: () => setLast('Archived') },
              { id: 'delete', label: 'Delete', destructive: true, onAction: () => setLast('Deleted') },
            ]}
          >
            <div style={{ padding: '14px 16px' }}>
              <div style={{ fontWeight: 500 }}>Quarterly budget</div>
              <div style={{ fontSize: 13, opacity: 0.72 }}>Dana sent a file</div>
            </div>
          </SwipeActions>
        </div>
      </div>
      <p style={{ margin: 0 }}>{last}</p>
    </div>
  );
}
