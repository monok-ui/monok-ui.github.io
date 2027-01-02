import { useRef } from 'react';
import { BackTop } from '@monok-ui/cozy-island/react';

export default function Example() {
  const boxRef = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={boxRef}
      tabIndex={0}
      role="region"
      aria-label="Release notes"
      style={{ width: '100%', height: 220, overflowY: 'auto', padding: 12 }}
    >
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i}>Update {i + 1}: smaller fixes and stability improvements across the dashboard.</p>
      ))}
      <BackTop target={() => boxRef.current ?? window} visibilityHeight={120} duration={300} />
    </div>
  );
}
