interface BaseItem {
  item_id: string;
  item_name: string;
  /** Ausente em eventos disparados a partir do carrinho — `CartItem` não guarda a categoria do produto. */
  category?: string;
  price: number;
}

interface ItemWithQuantity extends BaseItem {
  quantity: number;
}

export type AnalyticsEvent =
  | { name: "view_item_list"; items: BaseItem[]; category?: string }
  | { name: "select_item"; item: BaseItem }
  | { name: "view_item"; item: BaseItem }
  | { name: "add_to_cart"; item: ItemWithQuantity; value: number }
  | { name: "remove_from_cart"; item: ItemWithQuantity; value: number }
  | { name: "view_cart"; items: ItemWithQuantity[]; value: number };
