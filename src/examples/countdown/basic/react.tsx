import { useEffect, useState } from 'react';
import { Countdown } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [target, setTarget] = useState<number | null>(null);
  useEffect(() => {
    setTarget(Date.now() + 90_000);
  }, []);
  if (target === null) return null;
  return (
    <Countdown
      value={target}
      prefix="Starts in "
      format="HH:mm:ss"
      size="large"
      bordered
      reminder
      shake={15}
    />
  );
}
