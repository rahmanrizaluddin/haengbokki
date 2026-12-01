import { getItem, TOPPINGS } from "./menu";

export interface CartLine {
  /** `${itemId}::${variantLabel}` for menu items, `topping::${id}` for extras */
  key: string;
  name: string;
  variant?: string;
  unitPrice: number;
  qty: number;
}

export function formatRupiah(n: number): string {
  return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Short form used on tags: 15000 -> "15k" */
export function shortRupiah(n: number): string {
  return n % 1000 === 0 ? `${n / 1000}k` : formatRupiah(n);
}

export function lineFor(itemId: string, variantLabel?: string): Omit<CartLine, "qty"> | null {
  if (itemId.startsWith("topping::")) {
    const t = TOPPINGS.find((x) => `topping::${x.id}` === itemId);
    return t ? { key: itemId, name: t.name, unitPrice: t.price } : null;
  }
  const item = getItem(itemId);
  if (!item) return null;
  const variant = item.variants.find((v) => v.label === variantLabel) ?? item.variants[0];
  if (!variant) return null;
  const showVariant = item.variants.length > 1 || variant.label !== "Regular";
  return {
    key: `${item.id}::${variant.label}`,
    name: item.name,
    unitPrice: variant.price,
    ...(showVariant ? { variant: variant.label } : {}),
  };
}

export function addLine(lines: CartLine[], line: Omit<CartLine, "qty">, qty = 1): CartLine[] {
  const existing = lines.find((l) => l.key === line.key);
  if (existing) return lines.map((l) => (l.key === line.key ? { ...l, qty: l.qty + qty } : l));
  return [...lines, { ...line, qty }];
}

export function setQty(lines: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((l) => l.key !== key);
  return lines.map((l) => (l.key === key ? { ...l, qty } : l));
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.qty, 0);
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((s, l) => s + l.unitPrice * l.qty, 0);
}
