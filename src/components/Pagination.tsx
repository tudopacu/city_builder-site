import { Link } from 'react-router-dom';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="archive-pagination" aria-label="News pages">
      {currentPage > 1 && (
        <Link rel="prev" to={currentPage === 2 ? '/news' : `/news?page=${currentPage - 1}`}>← Newer news</Link>
      )}
      <span aria-current="page">Page {currentPage} of {totalPages}</span>
      {currentPage < totalPages && <Link rel="next" to={`/news?page=${currentPage + 1}`}>Older news →</Link>}
    </nav>
  );
}
