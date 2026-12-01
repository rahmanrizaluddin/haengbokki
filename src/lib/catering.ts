import { whatsappLink } from "./brand";

// Event catering terms published by Haengbokki.
export const CATERING = {
  minPax: 100,
  minDaysAhead: 7,
  minArea: "2 × 2 meter",
  events: ["Wedding", "Birthday", "Private Party", "Gathering", "Corporate Event"],
  provides: [
    "Live cooking stall",
    "Staff serving",
    "Peralatan memasak",
    "Peralatan makan",
    "Perlengkapan operasional",
  ],
  terms: [
    "Minimal pemesanan 100 pax",
    "Booking minimal H-7",
    "DP saat booking, pelunasan maksimal H-1 acara",
    "Menyediakan area minimal 2 × 2 meter",
    "Area Sukabumi & sekitarnya (transportasi luar Sukabumi menyesuaikan lokasi)",
  ],
} as const;

export interface CateringRequest {
  eventType: string;
  date: string; // yyyy-mm-dd
  location: string;
  pax: number;
}

function toUtcDay(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

/** Earliest bookable event date (yyyy-mm-dd) given today's date. */
export function earliestDate(today: Date): string {
  const d = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  d.setUTCDate(d.getUTCDate() + CATERING.minDaysAhead);
  return d.toISOString().slice(0, 10);
}

export function validateCatering(req: CateringRequest, today: Date): Partial<Record<keyof CateringRequest, string>> {
  const errors: Partial<Record<keyof CateringRequest, string>> = {};
  if (!req.eventType) errors.eventType = "Pilih jenis acara.";
  const day = toUtcDay(req.date);
  const min = toUtcDay(earliestDate(today));
  if (day === null) errors.date = "Pilih tanggal acara.";
  else if (min !== null && day < min) errors.date = `Booking minimal H-${CATERING.minDaysAhead}.`;
  if (!req.location.trim()) errors.location = "Isi lokasi acara.";
  if (!Number.isFinite(req.pax) || req.pax < CATERING.minPax) errors.pax = `Minimal ${CATERING.minPax} pax.`;
  return errors;
}

export function cateringLink(req: CateringRequest) {
  return whatsappLink(
    [
      "Halo Haengbokki, aku mau tanya Event Catering.",
      "",
      `Jenis acara: ${req.eventType}`,
      `Tanggal: ${req.date}`,
      `Lokasi: ${req.location}`,
      `Jumlah tamu (pax): ${req.pax}`,
    ].join("\n"),
  );
}
