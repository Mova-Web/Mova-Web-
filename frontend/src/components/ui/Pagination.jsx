const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-14 font-mono text-sm">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="px-3 py-2 border border-hairline disabled:opacity-30 hover:border-ink transition-colors"
      >
        Prev
      </button>
      <span className="px-3 text-stone">
        {page} / {totalPages}
      </span>
      <button
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className="px-3 py-2 border border-hairline disabled:opacity-30 hover:border-ink transition-colors"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
