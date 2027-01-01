import { Button, Popover } from '@monok-ui/sculpted-solid/react';

export default function PopoverSides() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Popover key={side} side={side} align="center" trigger={<Button variant="surface">{side}</Button>}>
          Opens on the {side}, or the opposite side when there is no room.
        </Popover>
      ))}
    </div>
  );
}
