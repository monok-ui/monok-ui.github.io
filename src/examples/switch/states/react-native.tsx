import { View } from 'react-native';
import { Switch } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <View style={{ gap: 16 }}>
      <Switch label="Sync over Wi-Fi" defaultChecked />
      <Switch label="Sync over mobile data" />
      <Switch label="Managed by your company" defaultChecked disabled />
    </View>
  );
}
