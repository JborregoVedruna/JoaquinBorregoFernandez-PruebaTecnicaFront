import { useState } from 'react';

export function usePagination() {

  const [page, setPage] = useState(0);

  const nextPage = () => setPage((prev) => prev + 1);
  const prevPage = () => setPage((prev) => Math.max(prev - 1, 0));
  const goToPage = (pageNumber: number) => setPage(pageNumber);

  return [
    page,
    nextPage,
    prevPage,
    goToPage,
] as const;
}
