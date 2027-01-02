import { useState } from 'react';
import { Pagination } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [page, setPage] = useState(2);
  const [pageSize, setPageSize] = useState(10);

  return (
    <div style={{ display: 'grid', gap: 8, width: '100%', maxWidth: 480 }}>
      <Pagination
        total={60}
        current={page}
        pageSize={pageSize}
        showTotal
        onChange={(nextPage, nextSize) => {
          setPage(nextPage);
          setPageSize(nextSize);
        }}
      />
      <span style={{ fontSize: 13 }}>
        Page {page} ({pageSize} per page)
      </span>
    </div>
  );
}
