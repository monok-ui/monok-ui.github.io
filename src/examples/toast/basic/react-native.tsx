import { View } from 'react-native';
import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/react-native';

function archive() {
  toast('Message archived', {
    action: { label: 'Undo', onClick: () => toast.success('Message restored') },
  });
}

export default function Example() {
  return (
    <View style={{ alignItems: 'flex-start' }}>
      <Button onPress={archive}>Archive message</Button>
      <Toaster />
    </View>
  );
}
