import { useState } from 'react';
import { NumberInput } from '@monok-ui/sculpted-solid/react';

export default function NumberInputBasic() {
  const [guests, setGuests] = useState<number | null>(2);

  return (
    <NumberInput
      label="Guests"
      min={1}
      max={12}
      value={guests}
      onValueChange={setGuests}
      description="Up to twelve at one table."
    />
  );
}
