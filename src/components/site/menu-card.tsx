import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MenuItem } from "@/lib/menu";
import { formatRupiah } from "@/lib/cart";
import { FoodTile } from "./food-tile";
import { useCart } from "./cart-context";

export function MenuCard({ item, className }: { item: MenuItem; className?: string }) {
  const { add } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = item.variants[variantIdx] ?? item.variants[0]!;
  const multi = item.variants.length > 1;
  const showLabel = multi || variant.label !== "Regular";

  return (
    <article className={cn("group flex flex-col border-2 border-ink bg-cream", className)}>
      <div className="relative">
        <FoodTile img={item.img} alt={item.name} className="aspect-square" imgClassName="group-hover:scale-[1.06] group-hover:-rotate-2" />
        {item.badge && (
          <span className="absolute left-3 top-3 -rotate-3 border-2 border-ink bg-mustard px-2 py-0.5 eyebrow font-bold text-ink">
            {item.badge}
          </span>
        )}
        <span className="pointer-events-none absolute bottom-2 right-3 font-hangul text-xl text-cream/80">{item.hangul}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 border-t-2 border-ink p-4">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight tracking-tight">{item.name}</h3>
          {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
        </div>

        {multi ? (
          <div role="radiogroup" aria-label={`Ukuran ${item.name}`} className="flex flex-wrap gap-1.5">
            {item.variants.map((v, i) => (
              <button
                key={v.label}
                type="button"
                role="radio"
                aria-checked={i === variantIdx}
                onClick={() => setVariantIdx(i)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  i === variantIdx ? "border-ink bg-ink text-cream" : "border-ink/25 hover:border-ink",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        ) : showLabel ? (
          <span className="eyebrow text-muted-foreground">{variant.label}</span>
        ) : null}

        <div className="mt-auto flex items-end justify-between gap-2">
          <div className="flex flex-col">
            {variant.was && <span className="font-mono text-xs text-muted-foreground line-through">{formatRupiah(variant.was)}</span>}
            <span className="font-mono text-lg font-bold text-gochu">{formatRupiah(variant.price)}</span>
          </div>
          <button
            type="button"
            onClick={() => add(item.id, variant.label)}
            aria-label={`Tambah ${item.name}${showLabel ? ` ${variant.label}` : ""} ke keranjang`}
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-ink bg-gochu text-cream shadow-[var(--shadow-sticker)] transition-all hover:-translate-y-0.5 hover:bg-chili active:translate-y-0 active:shadow-none"
          >
            <Plus className="size-5" strokeWidth={3} />
          </button>
        </div>
      </div>
    </article>
  );
}
