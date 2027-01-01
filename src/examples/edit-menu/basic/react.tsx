import { useState } from 'react';
import { EditMenu } from '@monok-ui/sculpted-solid/react';

export default function EditMenuBasic() {
  const [last, setLast] = useState('Select some text above');

  return (
    <div style={{ display: 'grid', gap: 10, maxWidth: 280 }}>
      <EditMenu
        items={[
          { id: 'copy', label: 'Copy', onSelect: () => setLast('Copied') },
          { id: 'highlight', label: 'Highlight', onSelect: () => setLast('Highlighted') },
          { id: 'comment', label: 'Comment', onSelect: () => setLast('Comment added') },
          { id: 'translate', label: 'Translate', onSelect: () => setLast('Translated') },
        ]}
      >
        <p style={{ margin: 0, lineHeight: 1.5 }}>
          Release notes for version two include shorter menus, faster wheels and cleaner contrast in dark mode.
        </p>
      </EditMenu>
      <span style={{ fontSize: 13 }}>{last}</span>
    </div>
  );
}
