import { Text, View } from 'react-native';
import { Badge, Button, Card } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Card title="Team plan" description="Renews on 1 February">
      <View style={{ gap: 12, marginTop: 12 }}>
        <Badge tone="success">Active</Badge>
        <Text>Eight of ten seats are in use.</Text>
        <Button variant="surface">Change plan</Button>
      </View>
    </Card>
  );
}
