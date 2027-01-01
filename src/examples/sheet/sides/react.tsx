import { Button, Sheet } from '@monok-ui/sculpted-solid/react';

const sides = ['start', 'end', 'top', 'bottom'] as const;

export default function SheetSides() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {sides.map((side) => (
        <Sheet
          key={side}
          side={side}
          title="Share this board"
          description="Anyone with the link can view it."
          trigger={<Button variant="surface">{side}</Button>}
          footer={({ close }) => <Button onClick={close}>Copy link</Button>}
        />
      ))}
    </div>
  );
}
