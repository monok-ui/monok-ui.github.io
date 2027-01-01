import { useState } from 'react';
import { Text, View } from 'react-native';
import { Avatar, Button, Skeleton, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ gap: 20, alignItems: 'flex-start', width: 280 }}>
      <View aria-busy={loading} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 }}>
        {loading ? <Skeleton shape="circle" width={40} height={40} /> : <Avatar name="Ada Lovelace" />}
        {loading ? (
          <Skeleton shape="text" lines={2} width={160} />
        ) : (
          <Text style={{ color: tokens.colors.fgPrimary }}>Ada Lovelace joined the team.</Text>
        )}
      </View>
      <Button variant="surface" onPress={() => setLoading(!loading)}>
        {loading ? 'Finish loading' : 'Load again'}
      </Button>
    </View>
  );
}
