import { ContextMenu } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <ContextMenu
      aria-label="Photo"
      style={{
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        width: 420,
        maxWidth: '100%',
        height: 220,
        whiteSpace: 'nowrap',
        border: '1px dashed color-mix(in srgb, currentColor 55%, transparent)',
        borderRadius: 20,
        fontSize: 14,
        fontWeight: 500,
      }}
      items={[
        { label: 'Open' },
        { label: 'Get Info' },
        { label: 'Rename', onSelect: () => console.log('rename') },
        'separator',
        { label: 'Duplicate' },
        { label: 'Share...', disabled: true },
        'separator',
        { label: 'Move to Trash', destructive: true },
      ]}
    >
      Right-click here
    </ContextMenu>
  );
}
