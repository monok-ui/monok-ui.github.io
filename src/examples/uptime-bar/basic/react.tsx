import { UptimeBar, type UptimeBarItem } from '@monok-ui/cozy-island/react';

const DAYS = ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26'];

const ITEMS: UptimeBarItem[] = DAYS.map((day, index) => ({
  key: day,
  label: day,
  status: index === 2 ? 'degraded' : index === 4 ? 'outage' : 'operational',
  description: index === 4 ? '12 min downtime' : '99.98% uptime',
}));

export default function Example() {
  return (
    <UptimeBar
      style={{ width: '100%' }}
      items={ITEMS}
      startLabel="7 days ago"
      summary="99.9% uptime"
      endLabel="Today"
      aria-label="API status history"
    />
  );
}
