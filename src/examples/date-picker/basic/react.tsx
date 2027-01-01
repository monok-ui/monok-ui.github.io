import { useState } from 'react';
import { DatePicker } from '@monok-ui/sculpted-solid/react';

export default function DatePickerBasic() {
  const [day, setDay] = useState<string | null>('2027-01-15');

  return <DatePicker label="Arrival" value={day} onValueChange={setDay} description="Check-in starts at three." />;
}
