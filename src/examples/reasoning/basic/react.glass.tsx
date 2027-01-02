import { Reasoning } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Reasoning duration={6} defaultOpen style={{ width: '100%', maxWidth: 420 }}>
      Low tide on Saturday is at 16:42, and the sun sets at 20:10. That leaves about three hours of light on wide sand.
    </Reasoning>
  );
}
