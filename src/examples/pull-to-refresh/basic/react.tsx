import { useState } from 'react';
import { PullToRefresh } from '@monok-ui/sculpted-solid/react';

export default function PullToRefreshBasic() {
  const [count, setCount] = useState(0);

  const handleRefresh = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setCount((current) => current + 1);
  };

  return (
    <PullToRefresh onRefresh={handleRefresh} style={{ width: '100%', height: 184 }}>
      <div style={{ display: 'grid', gap: 10, padding: 16 }}>
        <p style={{ margin: 0 }}>Refreshed {count} time(s)</p>
        <p style={{ margin: 0 }}>Flight LH 1167 — On time</p>
        <p style={{ margin: 0 }}>Train 204 — Platform 3</p>
        <p style={{ margin: 0 }}>Bus 42 — Due in 6 min</p>
        <p style={{ margin: 0 }}>Ferry B — Boarding</p>
      </div>
    </PullToRefresh>
  );
}
