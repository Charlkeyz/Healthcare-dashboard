import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 lg:mt-16 px-4 sm:px-6 flex items-center justify-center gap-3 sm:gap-6">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-zinc-900 border border-white/5 disabled:opacity-20 text-primary-400 active:scale-90 shadow-glow"
      >
        <ChevronLeft size={20} />
      </button>

      <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-zinc-500 whitespace-nowrap">
        PAGE <span className="text-white">{page}</span> / {totalPages}
      </span>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-zinc-900 border border-white/5 disabled:opacity-20 text-primary-400 active:scale-90 shadow-glow"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
