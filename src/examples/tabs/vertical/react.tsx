import { Tabs } from '@monok-ui/sculpted-solid/react';

export default function TabsVertical() {
  return (
    <Tabs
      label="Settings"
      orientation="vertical"
      activationMode="manual"
      style={{ width: 'min(100%, 460px)' }}
      items={[
        { value: 'profile', label: 'Profile', content: 'Your name and photo, as others see them.' },
        { value: 'security', label: 'Security', content: 'Password, passkeys and active sessions.' },
        { value: 'billing', label: 'Billing', content: 'Only owners can change billing.', disabled: true },
      ]}
    />
  );
}
