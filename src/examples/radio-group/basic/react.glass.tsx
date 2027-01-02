import { Glass, RadioGroup } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Glass variant="regular" style={{ padding: '16px 48px 16px 20px', borderRadius: 24 }}>
      <RadioGroup
        aria-label="Appearance"
        defaultValue="auto"
        items={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'auto', label: 'Automatic' },
        ]}
      />
    </Glass>
  );
}
