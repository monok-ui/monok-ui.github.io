import { useState } from 'react';
import { Combobox } from '@monok-ui/react-native';

const countries = [
  { value: 'br', label: 'Brazil', keywords: ['Brasil'] },
  { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
  { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
];

export default function Example() {
  const [country, setCountry] = useState('');

  return (
    <Combobox label="Country" items={countries} value={country} onValueChange={setCountry} />
  );
}
