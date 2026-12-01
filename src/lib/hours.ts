import { BRAND } from "./brand";

const WIB_OFFSET_MIN = 7 * 60;

/** Minutes since midnight in Sukabumi (WIB, UTC+7). */
export function wibMinutes(now: Date): number {
  const utc = now.getUTCHours() * 60 + now.getUTCMinutes();
  return (utc + WIB_OFFSET_MIN) % (24 * 60);
}

export function isOpenAt(now: Date): boolean {
  const m = wibMinutes(now);
  return m >= BRAND.openHour * 60 && m < BRAND.closeHour * 60;
}

export function statusLabel(now: Date): string {
  if (isOpenAt(now)) return `Buka sekarang · sampai ${BRAND.closeHour}.00`;
  return wibMinutes(now) < BRAND.openHour * 60
    ? `Tutup · buka ${BRAND.openHour}.00`
    : `Tutup · buka besok ${BRAND.openHour}.00`;
}
