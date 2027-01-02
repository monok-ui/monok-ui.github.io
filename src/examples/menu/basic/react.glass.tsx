import { Menu } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Menu
      aria-label="More"
      items={[
        { label: 'Rename', onSelect: () => console.log('rename') },
        { label: 'Duplicate' },
        'separator',
        { label: 'Delete', destructive: true },
      ]}
    />
  );
}
