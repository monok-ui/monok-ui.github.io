import { useState } from 'react';
import { Slider } from '@monok-ui/liquid-glass/react';

export default function Example() {
  const [volume, setVolume] = useState(40);
  return <Slider aria-label="Volume" value={volume} onValueChange={setVolume} style={{ width: 260 }} />;
}
