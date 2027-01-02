import { Glass, Spinner } from '@monok-ui/liquid-glass/react';

export default function Example() {
  return (
    <Glass
      variant="regular"
      style={{ display: 'flex', alignItems: 'center', gap: 28, padding: '20px 28px', borderRadius: 99 }}
    >
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </Glass>
  );
}
