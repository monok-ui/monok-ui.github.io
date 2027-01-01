import { View } from 'react-native';
import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <Button variant="surface" onPress={() => void toast.success('Payment received')}>
          Success
        </Button>
        <Button
          variant="surface"
          onPress={() => void toast.error('Payment failed', { description: 'The card was declined.' })}
        >
          Error
        </Button>
        <Button variant="surface" onPress={() => void toast.info('A new version is ready')}>
          Info
        </Button>
      </View>
      <Toaster />
    </>
  );
}
