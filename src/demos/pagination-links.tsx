import { Pagination } from '@monok-ui/react';

export default function PaginationLinks() {
  return <Pagination aria-label="Articles" totalItems={48} getHref={(page) => `?page=${page}`} />;
}
