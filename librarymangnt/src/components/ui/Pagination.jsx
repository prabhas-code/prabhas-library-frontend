import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const visiblePages = [];
  const first = Math.max(1, Math.min(page - 2, totalPages - 4));
  const last = Math.min(totalPages, first + 4);

  for (let i = first; i <= last; i++) {
    visiblePages.push(i);
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex justify-center items-center gap-1.5 mt-12 flex-wrap"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium bg-white border border-[#E7E2D9] text-[#14181F] hover:bg-[#F3F0EA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {first > 1 && (
        <>
          <button
            type="button"
            onClick={() => onPageChange(1)}
            className="w-10 h-10 rounded-full text-sm font-semibold text-[#525B6A] hover:bg-white hover:text-[#14181F] transition-colors cursor-pointer"
          >
            1
          </button>
          {first > 2 && <span className="px-1 text-[#858E9E]">…</span>}
        </>
      )}

      {visiblePages.map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onPageChange(num)}
          aria-current={page === num ? "page" : undefined}
          className={`w-10 h-10 rounded-full text-sm font-semibold transition-all cursor-pointer tabular-nums ${
            page === num
              ? "bg-[#14181F] text-white shadow-md shadow-slate-900/15"
              : "bg-white border border-[#E7E2D9] text-[#525B6A] hover:bg-[#F3F0EA] hover:text-[#14181F]"
          }`}
        >
          {num}
        </button>
      ))}

      {last < totalPages && (
        <>
          {last < totalPages - 1 && <span className="px-1 text-[#858E9E]">…</span>}
          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            className="w-10 h-10 rounded-full text-sm font-semibold text-[#525B6A] hover:bg-white hover:text-[#14181F] transition-colors cursor-pointer"
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium bg-white border border-[#E7E2D9] text-[#14181F] hover:bg-[#F3F0EA] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};

export default Pagination;
