import { useState } from 'react';
import { Button, CountUp } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [active, setActive] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <CountUp
        start={0}
        end={128450}
        duration={2.5}
        isCounting={active}
        thousandsSeparator=","
        prefix="$"
        variant="island"
        bordered
        celebrate={{ text: 'Goal!' }}
      />
      <Button onClick={() => setActive((v) => !v)}>{active ? 'Pause' : 'Resume'}</Button>
    </div>
  );
}
