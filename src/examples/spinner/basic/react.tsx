import { Spinner } from '@monok-ui/react';

export default function SpinnerBasic() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <Spinner size="sm" label="Loading comments" />
      <Spinner label="Loading messages" />
      <Spinner size="lg" label="Loading the map" />
    </div>
  );
}
