// Facts published by Haengbokki on instagram.com/haengbokki.id and haengbokki.pages.dev.
export const BRAND = {
  name: "Haengbokki",
  hangul: "행볶이",
  handle: "@haengbokki.id",
  tagline: "Sharing Happiness",
  motto: "단순한 음식, 진정한 행복",
  mottoEn: "Makanan sederhana, kebahagiaan sejati",
  descriptor: "Halal Korean Street Food · Sukabumi",
  whatsappNumber: "6285121155212",
  whatsappDisplay: "0851-2115-5212",
  address: "Area Parkir Kolam Renang Sport Garden, Cipanengah, Sukabumi",
  hoursLabel: "10.00–20.00 WIB",
  openHour: 10,
  closeHour: 20,
  rating: "4,9",
  reviewCount: 74,
  links: {
    maps: "https://maps.app.goo.gl/RSSmkGcw6WL7UYFy9",
    instagram: "https://www.instagram.com/haengbokki.id",
    tiktok: "https://www.tiktok.com/@haengbokki.id",
    gofood: "https://gofood.link/u/2yxGrV",
    grabfood: "https://app.grab.com/s/7ELVHVn6",
    shopeefood:
      "https://shopee.co.id/universal-link/now-food/shop/22596624?deep_and_deferred=1&shareChannel=copy_link",
  },
  dineIn: { tables: 5, seats: 20 },
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const REVIEWS = [
  {
    name: "Siti N.",
    date: "Sep 2026",
    quote:
      "jujur banget ini mah, makanannya enak enak paraahh harganya juga ramah banget di kantong, pokonya mala approve hehe",
  },
  {
    name: "Nazwa U.",
    date: "Nov 2026",
    quote: "terbaik makanannya enak suasana nya enak pelayanan nya baik mba² nya ramah",
  },
  {
    name: "Caca A.",
    date: "Sep 2026",
    tag: "Delivery",
    quote:
      "best banget makanan kesukaan aku semua ada disini jangan 😍 jgn ragu guyssss buat order akupun sampe berkali kli repeat order 😝",
  },
  {
    name: "Nasywa N.",
    date: "Agu 2026",
    tag: "Takeaway",
    quote: "jujur enak dan harganya jg affordable bgt, kalian harus coba 😝",
  },
  {
    name: "Sari O.",
    date: "Agu 2026",
    tag: "Delivery",
    quote: "Enak banget gk akan bosen meleleh dimulut thebesttt bikin mood naik 10000%",
  },
] as const;
