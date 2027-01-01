import { useState } from 'react';
import { Pagination } from '@monok-ui/sculpted-solid/react';

export default function PaginationBasic() {
  const [page, setPage] = useState(2);

  return (
    <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
      <span>
        Orders {(page - 1) * 20 + 1} to {Math.min(page * 20, 236)} of 236
      </span>
      <Pagination totalItems={236} pageSize={20} page={page} onPageChange={setPage} />
    </div>
  );
}
