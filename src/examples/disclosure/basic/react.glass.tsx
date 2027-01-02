import { Disclosure, Glass } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Glass variant="regular" style={{ width: '100%', maxWidth: 320, padding: '12px 18px', borderRadius: 24 }}>
      <Disclosure title="Advanced" defaultOpen>
        Tide heights are measured from the lowest water of the year.
      </Disclosure>
    </Glass>
  );
}
