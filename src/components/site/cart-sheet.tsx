import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "./cart-context";
import { CartLines, CartSummary, EmptyCart } from "./cart-panel";

export function CartSheet() {
  const { open, setOpen, lines, clear } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 border-l-2 border-ink bg-paper p-0 sm:max-w-md">
        <SheetHeader className="border-b-2 border-ink bg-gochu px-6 py-5 text-left text-cream">
          <span className="eyebrow text-cream/70">장바구니</span>
          <SheetTitle className="font-display text-3xl font-extrabold tracking-tight text-cream">Keranjang</SheetTitle>
          <SheetDescription className="sr-only">Daftar pesanan kamu</SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <div className="flex-1 px-6">
            <EmptyCart onBrowse={() => setOpen(false)} />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              <CartLines />
              <button type="button" onClick={clear} className="mt-2 eyebrow text-muted-foreground underline-offset-4 hover:text-gochu hover:underline">
                Kosongkan keranjang
              </button>
            </div>
            <div className="border-t-2 border-ink bg-cream px-6 py-5">
              <CartSummary onCheckout={() => setOpen(false)} />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
