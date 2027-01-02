import { Button, NoData } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <NoData
      variant="search"
      description="Try another keyword or clear your filters."
      extra={<Button>Clear filters</Button>}
      bordered
    />
  );
}
