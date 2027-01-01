import { useState } from 'react';
import { Text, View } from 'react-native';
import { SearchField, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const cities = ['Lisbon', 'London', 'Lyon', 'Lima'];

export default function Example() {
  const { tokens } = useMonokNative();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const matches = cities.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <View style={{ gap: 12, width: '100%' }}>
      <SearchField
        value={query}
        onValueChange={setQuery}
        onSubmit={setSubmitted}
        cancelable
        placeholder="Search cities"
        aria-label="Search cities"
      />
      <Text style={{ color: tokens.colors.fgPrimary }}>
        {matches.length} match(es): {matches.join(', ') || 'none'}
        {submitted ? ` (searched "${submitted}")` : ''}
      </Text>
    </View>
  );
}
