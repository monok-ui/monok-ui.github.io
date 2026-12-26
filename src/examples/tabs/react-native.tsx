import { Text } from 'react-native';
import { Tabs } from '@monok-ui/react-native';

const items = [
  { value: 'summary', label: 'Summary', content: <Text>Invoice 1042, due 14 January.</Text> },
  { value: 'items', label: 'Items', content: <Text>Two workshops at $240.00 each.</Text> },
];

export default function Example() {
  return <Tabs items={items} />;
}
