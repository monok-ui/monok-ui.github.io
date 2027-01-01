import { useState } from 'react';
import { View } from 'react-native';
import { Button, Progress } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [done, setDone] = useState(3);

  return (
    <View style={{ gap: 20, alignItems: 'flex-start', width: 280 }}>
      <Progress label="Uploading" value={done} max={8} valueText={`${done} of 8 files`} />
      <Button variant="surface" onPress={() => setDone((done + 1) % 9)}>
        Next file
      </Button>
    </View>
  );
}
