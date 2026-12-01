import { cn } from "@/lib/utils";
import { brandImg } from "@/lib/food-images";

/** The Haengbokki smiling-H mark, tinted with currentColor. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Haengbokki"
      className={cn("inline-block aspect-[400/308] bg-current", className)}
      style={{
        maskImage: `url(${brandImg.mark})`,
        WebkitMaskImage: `url(${brandImg.mark})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}

/** The official rounded wordmark, tinted with currentColor. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Haengbokki"
      className={cn("inline-block aspect-[1478/231] bg-current", className)}
      style={{
        maskImage: `url(${brandImg.wordmark})`,
        WebkitMaskImage: `url(${brandImg.wordmark})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}

/** Scalloped valance from the Haengbokki storefront awning (cream / green). */
export function Awning({ className, tone = "street" }: { className?: string; tone?: "street" | "red" | "cream" }) {
  const colors =
    tone === "street" ? ["bg-cream", "bg-awning"] : tone === "red" ? ["bg-gochu", "bg-gochu"] : ["bg-paper", "bg-paper"];
  return (
    <div aria-hidden className={cn("flex h-[22px] w-full overflow-hidden", className)}>
      {Array.from({ length: 80 }).map((_, i) => (
        <span key={i} className={cn("h-[22px] w-[44px] shrink-0 rounded-b-full", colors[i % 2])} />
      ))}
    </div>
  );
}

/** Rotated circular sticker, like the labels on Haengbokki's posts (치즈, 매콤). */
export function Sticker({
  children,
  className,
  rotate = -10,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      className={cn(
        "inline-flex aspect-square items-center justify-center rounded-full border-2 border-ink text-center leading-none shadow-[var(--shadow-sticker)] animate-wobble",
        className,
      )}
      style={{ ["--r" as string]: `${rotate}deg` }}
    >
      {children}
    </span>
  );
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden border-y-2 border-ink bg-ink py-3 text-mustard", className)}>
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl font-extrabold tracking-tight md:text-3xl">
            {t}
            <span className="text-chili">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
