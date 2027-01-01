import { useState } from 'react';
import { Text, View } from 'react-native';
import { PullToRefresh, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const departures = [
  'Flight LH 1167 — On time',
  'Train 204 — Platform 3',
  'Bus 42 — Due in 6 min',
  'Ferry B — Boarding',
];

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const [count, setCount] = useState(0);

  const refresh = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setCount((current) => current + 1);
  };

  return (
    <View style={{ height: 184 }}>
      <PullToRefresh onRefresh={refresh}>
        <View style={{ gap: 10, padding: 16 }}>
          <Text style={{ color }}>Refreshed {count} time(s)</Text>
          {departures.map((departure) => (
            <Text key={departure} style={{ color }}>
              {departure}
            </Text>
          ))}
        </View>
      </PullToRefresh>
    </View>
  );
}
