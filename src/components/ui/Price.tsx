interface PriceProps {
  price: number;
  discountedPrice: number;
  discountPercentage: number;
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "USD",
});

export function Price({
  price,
  discountedPrice,
  discountPercentage,
}: PriceProps) {
  const hasDiscount = discountPercentage > 0 && discountedPrice < price;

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
