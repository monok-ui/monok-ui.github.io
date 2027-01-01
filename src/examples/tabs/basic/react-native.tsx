import { Text } from 'react-native';
import { Tabs, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const panels = [
  { value: 'summary', label: 'Summary', text: 'Invoice 1042, due 14 January. Total $480.00.' },
  { value: 'items', label: 'Items', text: 'Two workshops at $240.00 each.' },
  { value: 'history', label: 'History', text: 'Sent on 26 December. Opened twice.' },
];

export default function Example() {
  const { tokens } = useMonokNative();

  return (
    <Tabs
      items={panels.map(({ value, label, text }) => ({
        value,
        label,
        content: <Text style={{ color: tokens.colors.fgPrimary }}>{text}</Text>,
      }))}
    />
  );
}
