import { useState } from 'react';
import { Slider } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [volume, setVolume] = useState(40);

  return (
    <Slider
      label="Volume"
      showValue
      step={5}
      value={volume}
      onValueChange={setVolume}
      formatValue={(value) => `${value}%`}
    />
  );
}
