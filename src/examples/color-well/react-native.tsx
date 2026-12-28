import { useState } from 'react';
import { ColorWell } from '@monok-ui/react-native';

export default function Example() {
  const [color, setColor] = useState('#007AFF');
  return <ColorWell label="Accent color" value={color} onValueChange={setColor} />;
}
