interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <nav className="news-pagination" aria-label="News pages">
      <button type="button" className="more-news-button" disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}>
        More News
      </button>
      {currentPage > 1 && (
        <div className="news-page-history">
          <button type="button" className="portal-button" onClick={() => onPageChange(currentPage - 1)}>
            Previous
          </button>
          {totalPages >= currentPage && <span>Page {currentPage} of {totalPages}</span>}
        </div>
      )}
    </nav>
  );
}
