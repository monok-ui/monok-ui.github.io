import { useState } from 'react';
import { Calendar, type CalendarEvent } from '@monok-ui/cozy-island/react';

const EVENTS: CalendarEvent[] = [
  { title: 'Kickoff', start: '2026-06-08 10:00', color: 'teal' },
  { title: 'Field trip', start: '2026-06-15', end: '2026-06-17', color: 'amber' },
  { title: 'Review', start: '2026-06-22 14:30', color: 'purple' },
];

export default function Example() {
  const [selected, setSelected] = useState('2026-06-15');

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 680 }}>
      <Calendar
        value={selected}
        onChange={setSelected}
        defaultPanelValue="2026-06"
        events={EVENTS}
        aria-label="Project schedule"
        style={{ width: '100%' }}
      />
      <span style={{ fontSize: 13 }}>Selected date: {selected}</span>
    </div>
  );
}
