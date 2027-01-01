import { Text, View } from 'react-native';
import { Badge, Button, Card, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();

  return (
    <Card title="Team plan" description="Renews on 1 February">
      <View style={{ gap: 12, marginTop: 12, alignItems: 'flex-start' }}>
        <Badge tone="success">Active</Badge>
        <Text style={{ color: tokens.colors.fgPrimary }}>Eight of ten seats are in use.</Text>
        <Button variant="surface">Change plan</Button>
      </View>
    </Card>
  );
}
