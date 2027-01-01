import { Button, Checkbox, Select, Sheet } from '@monok-ui/sculpted-solid/react';

const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];

export default function SheetBasic() {
  return (
    <Sheet
      title="Filter tasks"
      trigger={<Button variant="surface">Filters</Button>}
      footer={({ close }) => <Button onClick={close}>Show tasks</Button>}
    >
      <div style={{ display: 'grid', gap: 20, marginBlockStart: 16 }}>
        <Select label="Status" items={statuses} defaultValue="open" />
        <Checkbox label="Only tasks assigned to me" />
      </div>
    </Sheet>
  );
}
