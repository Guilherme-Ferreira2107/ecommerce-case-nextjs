"use client";

import { useProductFilters } from "@/hooks/useProductFilters";
import type { Category } from "@/lib/types";

interface CategoryFilterBarProps {
  categories: Category[];
}

export function CategoryFilterBar({ categories }: CategoryFilterBarProps) {
  const { category, setCategory } = useProductFilters();

  return (
    <nav
      aria-label="Filtrar por categoria"
      className="scroll-fade-x -mx-1 overflow-x-auto pb-1 sm:mx-0 sm:overflow-visible sm:pb-0"
    >
      <ul className="flex gap-2 px-1 sm:flex-wrap sm:px-0">
        <li>
          <button
            type="button"
            aria-pressed={category === undefined}
            onClick={() => setCategory(undefined)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm whitespace-nowrap transition-colors ${
              category === undefined
                ? "border-brand bg-brand text-brand-ink"
                : "border-line text-ink-soft hover:border-brand hover:text-brand"
            }`}
          >
            Todos
          </button>
        </li>
        {categories.map((cat) => (
          <li key={cat.slug}>
            <button
              type="button"
              aria-pressed={category === cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm whitespace-nowrap transition-colors ${
                category === cat.slug
                  ? "border-brand bg-brand text-brand-ink"
                  : "border-line text-ink-soft hover:border-brand hover:text-brand"
              }`}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
