import { useState } from 'react';
import { View } from 'react-native';
import { Button, Input, Popover } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [name, setName] = useState('Untitled');
  const [draft, setDraft] = useState(name);

  return (
    <Popover
      trigger={<Button variant="surface">{`Rename “${name}”`}</Button>}
      aria-label="Rename file"
      onOpenChange={(open) => open && setDraft(name)}
    >
      {({ close }) => {
        const rename = () => {
          setName(draft || 'Untitled');
          close();
        };
        return (
          <View style={{ gap: 16, width: 240 }}>
            <Input label="File name" value={draft} onValueChange={setDraft} onSubmit={rename} />
            <Button onPress={rename}>Rename</Button>
          </View>
        );
      }}
    </Popover>
  );
}
