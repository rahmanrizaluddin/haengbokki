import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatRupiah } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-context";

export function CartLines({ compact }: { compact?: boolean }) {
  const { lines, update } = useCart();
  return (
    <ul className="divide-y divide-dashed divide-ink/25">
      {lines.map((l) => (
        <li key={l.key} className={cn("flex items-center gap-3", compact ? "py-2.5" : "py-3.5")}>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-bold leading-tight tracking-tight">{l.name}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {l.variant ? `${l.variant} · ` : ""}
              {formatRupiah(l.unitPrice)}
            </p>
          </div>
          <div className="flex items-center rounded-full border-2 border-ink">
            <button type="button" aria-label={`Kurangi ${l.name}`} onClick={() => update(l.key, l.qty - 1)} className="flex size-8 items-center justify-center hover:text-gochu">
              <Minus className="size-3.5" strokeWidth={3} />
            </button>
            <span className="w-6 text-center font-mono text-sm font-bold" aria-live="polite">{l.qty}</span>
            <button type="button" aria-label={`Tambah ${l.name}`} onClick={() => update(l.key, l.qty + 1)} className="flex size-8 items-center justify-center hover:text-gochu">
              <Plus className="size-3.5" strokeWidth={3} />
            </button>
          </div>
          <span className="w-20 text-right font-mono text-sm font-bold">{formatRupiah(l.unitPrice * l.qty)}</span>
        </li>
      ))}
    </ul>
  );
}

export function EmptyCart({ onBrowse }: { onBrowse?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full border-2 border-dashed border-ink/40">
        <ShoppingBag className="size-6 text-muted-foreground" />
      </span>
      <div>
        <p className="font-display text-xl font-bold tracking-tight">Keranjang masih kosong</p>
        <p className="mt-1 text-sm text-muted-foreground">Mau jajan apa hari ini?</p>
      </div>
      <Button asChild variant="gochu" onClick={onBrowse}>
        <Link to="/menu">Lihat menu</Link>
      </Button>
    </div>
  );
}

/** Totals + checkout CTA, shared by the cart drawer and the menu sidebar. */
export function CartSummary({ onCheckout }: { onCheckout?: () => void }) {
  const { total, count } = useCart();
  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between border-t-2 border-ink pt-4">
        <span className="eyebrow">Total · {count} item</span>
        <span className="font-mono text-2xl font-bold text-gochu">{formatRupiah(total)}</span>
      </div>
      <Button asChild variant="gochu" size="xl" className="w-full">
        <Link to="/checkout" onClick={onCheckout}>
          Lanjut ke checkout
        </Link>
      </Button>
      <p className="text-center text-xs text-muted-foreground">Harga kedai · pickup & dine-in. Harga dapat berubah sewaktu-waktu.</p>
    </div>
  );
}
