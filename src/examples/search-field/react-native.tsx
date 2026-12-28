import { useState } from 'react';
import { SearchField } from '@monok-ui/react-native';

export default function Example() {
  const [query, setQuery] = useState('');

  return (
    <SearchField
      value={query}
      onValueChange={setQuery}
      onSubmit={(text) => console.log(text)}
      cancelable
      placeholder="Search cities"
      aria-label="Search cities"
    />
  );
}
