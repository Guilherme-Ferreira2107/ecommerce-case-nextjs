"use client";

import Image from "next/image";
import Link from "next/link";
import { currencyFormatter } from "@/components/ui/Price";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useCart } from "@/hooks/useCart";
import type { CartItem } from "@/lib/types";
import { buildProductPath } from "@/lib/slug";

interface CartLineItemProps {
  item: CartItem;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const track = useAnalytics();

  function handleRemove() {
    removeItem(item.productId);
    track({
      name: "remove_from_cart",
      value: item.price * item.quantity,
      item: {
        item_id: String(item.productId),
        item_name: item.title,
        price: item.price,
        quantity: item.quantity,
      },
    });
  }

  return (
    <li className="border-line flex flex-wrap items-center gap-3 border-b py-4 last:border-b-0 sm:gap-4">
      <Link
        href={buildProductPath({ id: item.productId, title: item.title })}
        className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4"
      >
        <div className="bg-surface-muted relative size-16 shrink-0 overflow-hidden rounded-sm">
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0">
          <p className="text-ink hover:text-brand text-sm font-medium">
            {item.title}
          </p>
          <p className="text-ink-soft text-xs">
            {currencyFormatter.format(item.price)} / unidade
          </p>
        </div>
      </Link>

      <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
        <QuantityStepper
          quantity={item.quantity}
          onChange={(quantity) => updateQuantity(item.productId, quantity)}
          itemLabel={item.title}
        />

        <p className="text-ink w-16 text-right text-sm font-semibold tabular-nums sm:w-20">
          {currencyFormatter.format(item.price * item.quantity)}
        </p>

        <button
          type="button"
          onClick={handleRemove}
          aria-label={`Remover ${item.title} da sacola`}
          className="text-danger hover:text-danger/80 cursor-pointer text-sm font-medium"
        >
          Remover
        </button>
      </div>
    </li>
  );
}
