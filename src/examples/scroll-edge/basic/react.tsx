import { ScrollEdge } from '@monok-ui/sculpted-solid/react';

const rows = Array.from({ length: 12 }, (_, index) => `Note ${index + 1}`);

export default function ScrollEdgeBasic() {
  return (
    <div
      role="region"
      aria-label="Notes"
      tabIndex={0}
      style={{ display: 'flex', flexDirection: 'column', width: '100%', height: 180, overflowY: 'auto' }}
    >
      <div style={{ display: 'grid', gap: 12, padding: 16 }}>
        {rows.map((row) => (
          <p key={row} style={{ margin: 0 }}>
            {row}
          </p>
        ))}
      </div>
      <ScrollEdge side="top" size={64} />
    </div>
  );
}
