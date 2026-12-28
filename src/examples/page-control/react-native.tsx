import { useState } from 'react';
import { PageControl } from '@monok-ui/react-native';

export default function Example() {
  const [page, setPage] = useState(0);

  return <PageControl aria-label="Onboarding slides" count={5} page={page} onPageChange={setPage} />;
}
