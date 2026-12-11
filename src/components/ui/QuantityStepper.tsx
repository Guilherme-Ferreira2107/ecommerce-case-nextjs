interface QuantityStepperProps {
  quantity: number;
  onChange: (quantity: number) => void;
  /** Nome do item, usado nos `aria-label` dos botões (ex. "Camisa Básica"). */
  itemLabel: string;
  min?: number;
}

export function QuantityStepper({
  quantity,
  onChange,
  itemLabel,
  min = 1,
}: QuantityStepperProps) {
  return (
    <div className="border-line inline-flex items-center rounded-md border">
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= min}
        aria-label={`Diminuir quantidade de ${itemLabel}`}
        className="text-ink hover:bg-surface-muted cursor-pointer px-3 py-1.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <span
        className="text-ink w-8 text-center text-sm font-medium tabular-nums"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        aria-label={`Aumentar quantidade de ${itemLabel}`}
        className="text-ink hover:bg-surface-muted cursor-pointer px-3 py-1.5 text-sm font-semibold"
      >
        +
      </button>
    </div>
  );
}
