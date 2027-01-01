import { useState } from 'react';
import { Button, Input, Popover } from '@monok-ui/sculpted-solid/react';

export default function PopoverBasic() {
  const [name, setName] = useState('Untitled');

  return (
    <Popover trigger={<Button variant="surface">Rename “{name}”</Button>} aria-label="Rename file">
      {({ close }) => (
        <form
          style={{ display: 'grid', gap: 16, width: 240 }}
          onSubmit={(event) => {
            event.preventDefault();
            setName(String(new FormData(event.currentTarget).get('name')) || 'Untitled');
            close();
          }}
        >
          <Input label="File name" name="name" defaultValue={name} />
          <Button type="submit">Rename</Button>
        </form>
      )}
    </Popover>
  );
}
