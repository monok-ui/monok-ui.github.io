import { useState } from 'react';
import { View } from 'react-native';
import { Button, Textarea } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  return (
    <View style={{ gap: 12 }}>
      <Textarea
        label="Why are you leaving?"
        value={reason}
        onValueChange={(next) => {
          setReason(next);
          setError('');
        }}
        error={error}
      />
      <View style={{ alignItems: 'flex-start' }}>
        <Button onPress={() => setError(reason ? '' : 'Write a few words')}>Send</Button>
      </View>
    </View>
  );
}
