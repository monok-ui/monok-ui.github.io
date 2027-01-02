import { useState } from 'react';
import { Rate } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [score, setScore] = useState(4);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 280 }}>
      <span style={{ fontWeight: 600 }}>Service rating</span>
      <Rate value={score} onChange={setScore} aria-label="Service rating" />
      <span style={{ fontSize: 13 }}>
        {score === 0 ? 'Not rated' : `${score} of 5 stars`}
      </span>
    </div>
  );
}
