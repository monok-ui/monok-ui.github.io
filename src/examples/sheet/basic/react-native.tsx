import { useState } from 'react';
import { View } from 'react-native';
import { Button, Checkbox, Select, Sheet } from '@monok-ui/sculpted-solid/react-native';

const statuses = [
  { value: 'any', label: 'Any status' },
  { value: 'open', label: 'Open' },
  { value: 'done', label: 'Done' },
];

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <View style={{ alignItems: 'flex-start' }}>
      <Button variant="surface" onPress={() => setOpen(true)}>
        Filters
      </Button>
      <Sheet title="Filter tasks" open={open} onOpenChange={setOpen}>
        <View style={{ gap: 20, marginTop: 16 }}>
          <Select label="Status" items={statuses} defaultValue="open" />
          <Checkbox label="Only tasks assigned to me" />
          <Button onPress={() => setOpen(false)}>Show tasks</Button>
        </View>
      </Sheet>
    </View>
  );
}
