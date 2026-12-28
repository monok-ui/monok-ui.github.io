import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Select, Sheet } from '@monok-ui/react-native';

const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="surface" onPress={() => setOpen(true)}>Filters</Button>
      <Sheet
        title="Filter tasks"
        open={open}
        onOpenChange={setOpen}
        detents={[0.45, 0.85]}
      >
        <View style={{ gap: 16 }}>
          <Select label="Status" items={statuses} defaultValue="open" />
          <Checkbox label="Only tasks assigned to me" />
          <Button onPress={() => setOpen(false)}>Show tasks</Button>
        </View>
      </Sheet>
    </>
  );
}
