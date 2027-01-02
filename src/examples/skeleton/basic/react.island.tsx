import { useState } from 'react';
import { Button, Skeleton, SkeletonAvatar, SkeletonButton } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 320 }}>
      <div>
        <Button onClick={() => setLoading(!loading)}>{loading ? 'Show content' : 'Show skeleton'}</Button>
      </div>
      <Skeleton loading={loading} variant="rect" heightValue={96}>
        <div>Quarterly summary is ready to read.</div>
      </Skeleton>
      <Skeleton loading={loading} variant="paragraph" rows={3}>
        <p>Revenue grew steadily across all regions last quarter, led by repeat subscriptions and new team plans.</p>
      </Skeleton>
      {loading && (
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <SkeletonAvatar size="small" />
          <Skeleton width="50%" />
          <SkeletonButton size="small" />
        </div>
      )}
    </div>
  );
}
