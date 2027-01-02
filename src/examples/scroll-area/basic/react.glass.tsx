import { ScrollArea, Toolbar, ToolbarTitle } from '@monok-ui/liquid-glass/react';
import { Plus } from 'lucide-react';

const notes = [
  'Glass in the bar bends what scrolls under it.',
  'What passes behind the bar goes out of focus and fades.',
  'A line appears at the bottom of the bar once content scrolls under it.',
  'The scrollbar starts below the bar so it stays sharp.',
];

export default function Example() {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: 420,
        maxWidth: '100%',
        height: 320,
        borderRadius: 14,
        overflow: 'hidden',
        background: 'Canvas',
        color: 'CanvasText',
        border: '1px solid color-mix(in srgb, currentColor 14%, transparent)',
        boxShadow: '0 12px 40px rgb(0 0 0 / 0.12)',
        fontSize: 14,
      }}
    >
      <Toolbar
        aria-label="Notes"
        style={{ position: 'absolute', inset: '0 0 auto', zIndex: 1, padding: '12px 12px 8px' }}
        items={[<ToolbarTitle title="Notes" subtitle="24 notes" />, 'spacer', [{ label: 'New Note', icon: <Plus size={18} strokeWidth={1.5} aria-hidden /> }]]}
      />
      <ScrollArea bar={56} role="region" aria-label="All notes" tabIndex={0}>
        <div style={{ padding: '4px 16px 16px' }}>
          {Array.from({ length: 24 }, (_, index) => (
            <p key={index} style={{ margin: 0, padding: '10px 0', borderBottom: '1px solid color-mix(in srgb, currentColor 10%, transparent)' }}>
              <strong style={{ display: 'block', fontWeight: 600 }}>Note {index + 1}</strong>
              <span style={{ opacity: 0.6 }}>{notes[index % notes.length]}</span>
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
