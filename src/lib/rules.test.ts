import { describe, expect, it } from "vitest";
import { addLine, cartTotal, formatRupiah, lineFor } from "./cart";
import { isOpenAt } from "./hours";
import { validateCatering } from "./catering";
import { timeSlots, validateCheckout } from "./checkout";

describe("prices", () => {
  it("Teokpokki Classic Large costs Rp22.000", () => {
    expect(lineFor("teokpokki-classic", "Large")?.unitPrice).toBe(22000);
  });
  it("Combo Party costs Rp145.000", () => {
    expect(lineFor("combo-party")?.unitPrice).toBe(145000);
  });
  it("formats rupiah with dot separators", () => {
    expect(formatRupiah(145000)).toBe("Rp145.000");
  });
});

describe("cart", () => {
  it("totals 2 Classic Medium + 1 Corndog Original as Rp42.000", () => {
    let lines = addLine([], lineFor("teokpokki-classic", "Medium")!, 2);
    lines = addLine(lines, lineFor("corndog-original")!);
    expect(cartTotal(lines)).toBe(42000);
  });
});

describe("opening hours (10.00–20.00 WIB)", () => {
  it("is open at 10:00 WIB", () => {
    expect(isOpenAt(new Date("2026-11-23T03:00:00Z"))).toBe(true);
  });
  it("is closed at 20:00 WIB", () => {
    expect(isOpenAt(new Date("2026-11-23T13:00:00Z"))).toBe(false);
  });
});

describe("checkout pickup times", () => {
  it("first slot is 10.00 and last is 19.30", () => {
    const s = timeSlots();
    expect(s[0]).toBe("10.00");
    expect(s.at(-1)).toBe("19.30");
  });
  it("rejects a pickup time at 20.00", () => {
    const f = { name: "Rahman", phone: "081234567890", type: "pickup" as const, time: "20.00", pay: "kasir" as const, note: "" };
    expect(validateCheckout(f).time).toBeDefined();
    expect(validateCheckout({ ...f, time: "12.30" })).toEqual({});
  });
});

describe("catering terms", () => {
  const today = new Date(2026, 10, 23);
  const ok = { eventType: "Wedding", date: "2026-11-30", location: "Sukabumi", pax: 100 };
  it("accepts 100 pax booked 7 days ahead", () => {
    expect(validateCatering(ok, today)).toEqual({});
  });
  it("rejects fewer than 100 pax", () => {
    expect(validateCatering({ ...ok, pax: 99 }, today).pax).toBeDefined();
  });
  it("rejects a date less than 7 days ahead", () => {
    expect(validateCatering({ ...ok, date: "2026-11-29" }, today).date).toBeDefined();
  });
});
