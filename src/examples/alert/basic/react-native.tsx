import { View } from 'react-native';
import { Alert, Button } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ gap: 12 }}>
      <Alert
        title="Payment failed"
        tone="danger"
        action={<Button variant="surface" size="sm">Update card</Button>}
      >
        The bank declined the card that ends in 4242.
      </Alert>
      <Alert title="Your trial ends on Friday" tone="warning" />
      <Alert title="Backups run every night at two" />
    </View>
  );
}
