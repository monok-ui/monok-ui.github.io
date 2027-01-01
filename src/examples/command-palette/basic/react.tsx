import { useState } from 'react';
import { Button, CommandPalette } from '@monok-ui/sculpted-solid/react';

const commands = [
  { id: 'new-task', label: 'New task', group: 'Create', shortcut: 'N' },
  { id: 'new-project', label: 'New project', group: 'Create' },
  { id: 'inbox', label: 'Go to inbox', group: 'Go to', keywords: ['mail', 'messages'] },
  { id: 'calendar', label: 'Go to calendar', group: 'Go to' },
  { id: 'theme', label: 'Change theme', group: 'Settings', keywords: ['dark', 'light'] },
];

export default function CommandPaletteBasic() {
  const [last, setLast] = useState('nothing yet');

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <CommandPalette
        items={commands}
        hotkey="Mod+K"
        trigger={<Button variant="surface">Find a command</Button>}
        onSelect={(command) => setLast(command.label)}
      />
      <span>Last command: {last}</span>
    </div>
  );
}
