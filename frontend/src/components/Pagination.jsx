export default function Pagination({ meta, onChange, maxVisible = 7 }) {
  if (!meta) return null;
  const { page = 1, totalPages = 1 } = meta;

  if (totalPages <= 1) return null;

  const half = Math.floor(maxVisible / 2);
  let start = Math.max(1, page - half);
  let end = start + maxVisible - 1;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - maxVisible + 1);
  }

  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const hasPrevGroup = start > 1;
  const hasNextGroup = end < totalPages;

  const btnBase =
    "px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="flex justify-center mt-4 gap-2 items-center flex-wrap">
      <button
        className={`${btnBase} px-2`}
        onClick={() => onChange(1)}
        disabled={page === 1}
        aria-label="first page"
      >
        {"<<"}
      </button>

      <button
        className={`${btnBase} px-2`}
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        aria-label="previous page"
      >
        {"<"}
      </button>

      {hasPrevGroup && (
        <button
          className={`${btnBase} px-3`}
          onClick={() => onChange(Math.max(1, start - maxVisible))}
          aria-label="previous pages"
        >
          ...
        </button>
      )}

      {pages.map((p) => (
        <button
          key={p}
          className={`${btnBase} ${p === page ? "bg-black text-white" : ""}`}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </button>
      ))}

      {hasNextGroup && (
        <button
          className={`${btnBase} px-3`}
          onClick={() => onChange(Math.min(totalPages, end + maxVisible))}
          aria-label="next pages"
        >
          ...
        </button>
      )}

      <button
        className={`${btnBase} px-2`}
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        aria-label="next page"
      >
        {">"}
      </button>

      <button
        className={`${btnBase} px-2`}
        onClick={() => onChange(totalPages)}
        disabled={page === totalPages}
        aria-label="last page"
      >
        {">>"}
      </button>
    </div>
  );
}