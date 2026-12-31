import { useState } from 'react';
import { Text, View } from 'react-native';
import { Button, MonokNativeProvider, Select } from '@monok-ui/react-native';

const sizes = [
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];

export default function Example() {
  const [size, setSize] = useState('small');
  const [orders, setOrders] = useState(0);

  return (
    <MonokNativeProvider>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <View style={{ gap: 16, width: 240 }}>
          <Select label="Coffee" items={sizes} value={size} onValueChange={setSize} />
          <Button onPress={() => setOrders(orders + 1)}>{`Order ${size}`}</Button>
          <Text aria-live="polite" style={{ color: 'black' }}>Orders: {orders}</Text>
        </View>
      </View>
    </MonokNativeProvider>
  );
}
