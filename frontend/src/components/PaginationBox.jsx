const PaginationBox = ({ pageData, onPageChange }) => {
  if (!pageData) {
    return null;
  }

  return (
    <div className="pagination-box">
      <button
        className="secondary-button"
        disabled={pageData.currentPage === 1}
        onClick={() => onPageChange(pageData.currentPage - 1)}
      >
        Previous
      </button>
      <span>
        Page {pageData.currentPage} of {pageData.totalPages}
      </span>
      <button
        className="secondary-button"
        disabled={pageData.currentPage === pageData.totalPages}
        onClick={() => onPageChange(pageData.currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
};

export default PaginationBox;
