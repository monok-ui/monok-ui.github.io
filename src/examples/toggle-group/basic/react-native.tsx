import { useState } from 'react';
import { ToggleGroup } from '@monok-ui/sculpted-solid/react-native';

const views = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'calendar', label: 'Calendar' },
];

export default function Example() {
  const [view, setView] = useState(['board']);

  return <ToggleGroup label="View" required items={views} value={view} onValueChange={setView} />;
}
