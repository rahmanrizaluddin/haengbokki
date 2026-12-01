// Demo checkout (portfolio): nothing is sent or charged. Rules mirror the real stall:
// pickup or dine-in only, during opening hours 10.00–20.00 WIB.
import { BRAND } from "./brand";
import { cartTotal, type CartLine } from "./cart";

export type OrderType = "pickup" | "dinein";
export type PayMethod = "qris" | "kasir";

export const ORDER_TYPES: { id: OrderType; label: string; hint: string }[] = [
  { id: "pickup", label: "Ambil di kedai", hint: "Pickup & take away" },
  { id: "dinein", label: "Makan di tempat", hint: `${BRAND.dineIn.tables} meja · ${BRAND.dineIn.seats} kursi` },
];

export const PAY_METHODS: { id: PayMethod; label: string; hint: string }[] = [
  { id: "qris", label: "QRIS", hint: "Scan & bayar (simulasi)" },
  { id: "kasir", label: "Bayar di kasir", hint: "Tunai atau non-tunai saat ambil" },
];

/** 30-minute slots from opening until the last slot before closing (19.30). */
export function timeSlots(): string[] {
  const slots: string[] = [];
  for (let m = BRAND.openHour * 60; m < BRAND.closeHour * 60; m += 30) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`);
  }
  return slots;
}

export interface CheckoutForm {
  name: string;
  phone: string;
  type: OrderType;
  time: string;
  pay: PayMethod;
  note: string;
}

export function validateCheckout(f: CheckoutForm): Partial<Record<keyof CheckoutForm, string>> {
  const e: Partial<Record<keyof CheckoutForm, string>> = {};
  if (f.name.trim().length < 2) e.name = "Isi nama kamu.";
  const digits = f.phone.replace(/[\s-]/g, "");
  if (!/^(\+62|62|0)8\d{7,11}$/.test(digits)) e.phone = "Nomor HP belum valid, contoh 0812-3456-7890.";
  if (!timeSlots().includes(f.time)) e.time = `Pilih jam antara ${BRAND.hoursLabel}.`;
  return e;
}

export interface PlacedOrder {
  number: string;
  form: CheckoutForm;
  lines: CartLine[];
  total: number;
  placedAt: string;
}

export function orderNumber(now: Date, seed: number): string {
  const d = `${now.getDate()}`.padStart(2, "0") + `${now.getMonth() + 1}`.padStart(2, "0");
  return `HB-${d}-${String(seed % 1000).padStart(3, "0")}`;
}

export function placeOrder(form: CheckoutForm, lines: CartLine[], now = new Date(), seed = Math.floor(Math.random() * 1000)): PlacedOrder {
  return { number: orderNumber(now, seed), form, lines, total: cartTotal(lines), placedAt: now.toISOString() };
}
