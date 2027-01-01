import { useState } from 'react';
import { Switch } from '@monok-ui/sculpted-solid/react';

export default function SwitchBasic() {
  const [quiet, setQuiet] = useState(false);

  return (
    <Switch
      label="Quiet hours"
      description={quiet ? 'No alerts from 22:00 to 07:00' : 'Alerts arrive at any time'}
      checked={quiet}
      onCheckedChange={setQuiet}
    />
  );
}
