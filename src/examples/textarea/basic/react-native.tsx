import { useState } from 'react';
import { Textarea } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [note, setNote] = useState('');

  return (
    <Textarea
      label="Delivery note"
      maxLength={120}
      placeholder="Ring twice"
      description="The driver sees this."
      value={note}
      onValueChange={setNote}
    />
  );
}
