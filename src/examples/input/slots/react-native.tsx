import { View } from 'react-native';
import { Input } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ gap: 16 }}>
      <Input label="Amount" defaultValue="48.00" inputProps={{ keyboardType: 'decimal-pad' }} />
      <Input label="Filter" defaultValue="invoices" clearable />
      <Input label="Workspace" defaultValue="acme" disabled />
    </View>
  );
}
