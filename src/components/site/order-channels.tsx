import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

const APPS = [
  {
    name: "GoFood",
    href: BRAND.links.gofood,
    logo: "/images/Gofood.webp",
  },
  {
    name: "GrabFood",
    href: BRAND.links.grabfood,
    logo: "/images/GrabFood.jpeg",
  },
  {
    name: "ShopeeFood",
    href: BRAND.links.shopeefood,
    logo: "/images/ShopeeFood.png.png",
  },
] as const;

export function DeliveryApps({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "cream";
}) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-3", className)}>
      {APPS.map((app) => (
        <a
          key={app.name}
          href={app.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pesan melalui ${app.name}`}
          className={cn(
            "group flex min-w-0 items-center justify-between gap-3 border-2 px-4 py-5 transition-colors -ml-[2px] -mt-[2px] first:ml-0",
            tone === "ink"
              ? "border-ink hover:bg-ink hover:text-cream"
              : "border-cream hover:bg-cream hover:text-gochu"
          )}
        >
          <span className="flex h-11 w-[140px] min-w-0 shrink-0 items-center justify-start">
            <img
              src={app.logo}
              alt={`${app.name} logo`}
              loading="eager"
              className="block max-h-9 max-w-full object-contain object-left"
            />
          </span>

          <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      ))}
    </div>
  );
}
