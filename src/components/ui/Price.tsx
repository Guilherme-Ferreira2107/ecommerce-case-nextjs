interface PriceProps {
  price: number;
  discountedPrice: number;
  discountPercentage: number;
  /** "tag" renders the hang-tag signature badge (used on product imagery); "plain" is inline text. */
  variant?: "plain" | "tag";
}

export const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "USD",
});

export function Price({
  price,
  discountedPrice,
  discountPercentage,
  variant = "plain",
}: PriceProps) {
  const hasDiscount = discountPercentage > 0 && discountedPrice < price;

  if (variant === "tag") {
    return (
      <span className="hang-tag bg-chalk text-chalk-ink -rotate-2 rounded-sm px-2 py-1 text-xs font-bold shadow-sm">
        {currencyFormatter.format(discountedPrice)}
        {hasDiscount && (
          <span className="text-chalk-ink/60 font-medium line-through">
            {currencyFormatter.format(price)}
          </span>
        )}
      </span>
    );
  }

  if (!hasDiscount) {
    return (
      <span className="text-ink font-semibold">
        {currencyFormatter.format(price)}
      </span>
    );
  }

  return (
    <span className="flex items-baseline gap-2">
      <span className="text-ink font-semibold">
        {currencyFormatter.format(discountedPrice)}
      </span>
      <span className="text-ink-soft text-sm line-through">
        {currencyFormatter.format(price)}
      </span>
    </span>
  );
}
