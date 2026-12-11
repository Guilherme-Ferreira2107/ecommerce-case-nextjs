"use client";

import { useProductFilters } from "@/hooks/useProductFilters";

interface PaginationProps {
  total: number;
  limit: number;
}

export function Pagination({ total, limit }: PaginationProps) {
  const { page, setPage } = useProductFilters();
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Paginação"
      className="flex items-center justify-center gap-4 py-6"
    >
      <button
        type="button"
        onClick={() => setPage(page - 1)}
        disabled={page <= 1}
        className="border-line text-ink cursor-pointer rounded-md border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
      >
        Anterior
      </button>
      <p className="text-ink-soft text-sm" aria-live="polite">
        Página {page} de {totalPages}
      </p>
      <button
        type="button"
        onClick={() => setPage(page + 1)}
        disabled={page >= totalPages}
        className="border-line text-ink cursor-pointer rounded-md border px-3 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40"
      >
        Próxima
      </button>
    </nav>
  );
}
