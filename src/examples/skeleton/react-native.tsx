import { useState } from 'react';
import { Text, View } from 'react-native';
import { Avatar, Button, Skeleton } from '@monok-ui/react-native';

export default function Example() {
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {loading ? <Skeleton shape="circle" width={40} height={40} /> : <Avatar name="Ada Lovelace" />}
        {loading ? <Skeleton shape="text" lines={2} width={160} /> : <Text>Ada Lovelace joined the team.</Text>}
      </View>
      <Button variant="surface" onPress={() => setLoading(!loading)}>
        {loading ? 'Finish loading' : 'Load again'}
      </Button>
    </View>
  );
}
