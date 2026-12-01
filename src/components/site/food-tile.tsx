import { cn } from "@/lib/utils";
import { foodImg, type FoodImageKey } from "@/lib/food-images";

/** Food photo on its native gochu backdrop — the tile colour matches the photo edge exactly. */
export function FoodTile({
  img,
  alt,
  className,
  imgClassName,
  eager,
}: {
  img: FoodImageKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-gochu", className)}>
      <img
        src={foodImg[img]}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        width={640}
        height={640}
        className={cn("size-full object-contain transition-transform duration-500 ease-out", imgClassName)}
      />
    </div>
  );
}
