import { useState } from 'react';
import { Avatar, Button, Skeleton } from '@monok-ui/sculpted-solid/react';

export default function SkeletonBasic() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ display: 'grid', gap: 20, justifyItems: 'start', width: 280 }}>
      <div aria-busy={loading} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 48 }}>
        {loading ? <Skeleton shape="circle" width={40} height={40} /> : <Avatar name="Ada Lovelace" />}
        {loading ? <Skeleton shape="text" lines={2} width={160} /> : <span>Ada Lovelace joined the team.</span>}
      </div>
      <Button variant="surface" onClick={() => setLoading(!loading)}>
        {loading ? 'Finish loading' : 'Load again'}
      </Button>
    </div>
  );
}
