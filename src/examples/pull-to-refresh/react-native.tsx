import { useState } from 'react';
import { Text } from 'react-native';
import { PullToRefresh } from '@monok-ui/react-native';

export default function Example() {
  const [count, setCount] = useState(0);

  const refresh = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setCount((current) => current + 1);
  };

  return (
    <PullToRefresh onRefresh={refresh} style={{ height: 160 }}>
      <Text>Refreshed {count} time(s)</Text>
    </PullToRefresh>
  );
}
