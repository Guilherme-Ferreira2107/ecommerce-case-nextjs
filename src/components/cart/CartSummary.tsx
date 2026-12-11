import { currencyFormatter } from "@/components/ui/Price";

interface CartSummaryProps {
  subtotal: number;
  itemCount: number;
}

export function CartSummary({ subtotal, itemCount }: CartSummaryProps) {
  return (
    <div className="border-line bg-surface-muted flex flex-col gap-3 rounded-lg border p-5">
      <div className="flex items-center justify-between">
        <span className="text-ink-soft text-sm">
          {itemCount} {itemCount === 1 ? "item" : "itens"}
        </span>
        <span className="text-ink text-lg font-bold">
          {currencyFormatter.format(subtotal)}
        </span>
      </div>
      <button
        type="button"
        disabled
        title="Fora do escopo deste case técnico"
        className="bg-brand text-brand-ink hover:bg-brand-deep w-full cursor-pointer rounded-md px-4 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Finalizar compra
      </button>
    </div>
  );
}
