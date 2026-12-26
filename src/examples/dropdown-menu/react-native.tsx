import { Button, DropdownMenu } from '@monok-ui/react-native';

export default function Example() {
  return (
    <DropdownMenu
      trigger={<Button variant="surface">Project actions</Button>}
      onSelect={(item) => console.log(item.id)}
      items={[
        { id: 'rename', label: 'Rename' },
        { type: 'separator' },
        { id: 'delete', label: 'Delete project', destructive: true },
      ]}
    />
  );
}
