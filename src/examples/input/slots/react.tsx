import { Input } from '@monok-ui/sculpted-solid/react';

export default function InputSlots() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Input label="Amount" inputMode="decimal" defaultValue="48.00" startSlot="$" endSlot="USD" />
      <Input label="Filter" defaultValue="invoices" clearable />
      <Input label="Workspace" defaultValue="acme" disabled />
    </div>
  );
}
