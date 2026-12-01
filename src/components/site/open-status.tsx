import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { isOpenAt, statusLabel } from "@/lib/hours";
import { BRAND } from "@/lib/brand";

/** Live open/closed pill, computed in WIB after hydration. */
export function OpenStatus({ className, tone = "ink" }: { className?: string; tone?: "ink" | "cream" }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  const open = now ? isOpenAt(now) : null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 eyebrow",
        tone === "ink" ? "border-ink/20 text-ink" : "border-cream/40 text-cream",
        className,
      )}
    >
      <span className="relative flex size-2">
        {open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-awning opacity-75" />}
        <span className={cn("relative inline-flex size-2 rounded-full", open === false ? "bg-chili" : "bg-awning")} />
      </span>
      {now ? statusLabel(now) : `Buka ${BRAND.hoursLabel}`}
    </span>
  );
}
