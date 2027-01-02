import { useState } from 'react';
import { Button, Loading } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [active, setActive] = useState(false);
  return (
    <div>
      <Button
        onClick={() => {
          setActive(true);
          window.setTimeout(() => setActive(false), 1500);
        }}
      >
        Load report
      </Button>
      <Loading type="circle" active={active} tip="Loading report..." onClick={() => setActive(false)} />
    </div>
  );
}
