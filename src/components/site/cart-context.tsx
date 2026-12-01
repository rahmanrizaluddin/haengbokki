import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { addLine, cartCount, cartTotal, lineFor, setQty, type CartLine } from "@/lib/cart";

interface CartState {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (itemId: string, variant?: string, qty?: number) => void;
  update: (key: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartState | null>(null);
const STORAGE_KEY = "haengbokki-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const add = useCallback((itemId: string, variant?: string, qty = 1) => {
    const line = lineFor(itemId, variant);
    if (!line) return;
    setLines((prev) => addLine(prev, line, qty));
    toast(`${line.name}${line.variant ? ` · ${line.variant}` : ""}`, {
      description: "Masuk ke keranjang",
      action: { label: "Lihat", onClick: () => setOpen(true) },
    });
  }, []);

  const update = useCallback((key: string, qty: number) => setLines((prev) => setQty(prev, key, qty)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, count: cartCount(lines), total: cartTotal(lines), open, setOpen, add, update, clear }),
    [lines, open, add, update, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
