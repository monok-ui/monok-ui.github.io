import { Tabs } from '@monok-ui/sculpted-solid/react';

export default function TabsBasic() {
  return (
    <Tabs
      label="Invoice"
      style={{ width: 'min(100%, 420px)' }}
      items={[
        { value: 'summary', label: 'Summary', content: 'Invoice 1042, due 14 January. Total $480.00.' },
        { value: 'items', label: 'Items', content: 'Two workshops at $240.00 each.' },
        { value: 'history', label: 'History', content: 'Sent on 26 December. Opened twice.' },
      ]}
    />
  );
}
