import { View } from 'react-native';
import { Button, Separator } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ gap: 16, width: 260 }}>
      <Button>Continue with email</Button>
      <Separator label="or" />
      <Button variant="surface">Continue with a passkey</Button>
    </View>
  );
}
