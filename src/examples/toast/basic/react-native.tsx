import { View } from 'react-native';
import { Button, Toaster, toast } from '@monok-ui/react-native';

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
