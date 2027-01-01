import { useState } from 'react';
import { View } from 'react-native';
import { Button, Switch } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [loading, setLoading] = useState(true);

  return (
    <View style={{ gap: 16, alignItems: 'flex-start' }}>
      <Switch label="Loading" checked={loading} onCheckedChange={setLoading} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <Button loading={loading}>Export</Button>
        <Button loading={loading} loadingLabel="Exporting" variant="surface">
          Export
        </Button>
      </View>
    </View>
  );
}
