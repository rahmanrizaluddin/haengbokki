// Haengbokki stall menu & prices as published on haengbokki.pages.dev (pickup & take away).
// Delivery-app prices can differ. Keep names and prices exactly as the brand lists them.
import type { FoodImageKey } from "./food-images";

export type CategoryId = "teokpokki" | "dimsum" | "snacks" | "other" | "combo" | "drinks";

export interface Variant {
  label: string;
  price: number;
  /** Price before the combo discount, shown struck through. */
  was?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  hangul: string;
  category: CategoryId;
  img: FoodImageKey;
  note?: string;
  badge?: string;
  variants: Variant[];
}

export interface Category {
  id: CategoryId;
  name: string;
  hangul: string;
  blurb: string;
  cover: FoodImageKey;
}

export const CATEGORIES: Category[] = [
  {
    id: "teokpokki",
    name: "Teokpokki",
    hangul: "떡볶이",
    blurb: "Kue beras kenyal dengan saus khas Haengbokki.",
    cover: "teokpokki-rose",
  },
  {
    id: "dimsum",
    name: "Dimsum",
    hangul: "딤섬",
    blurb: "Dimsum lembut dengan aneka saus.",
    cover: "dimsum-mix",
  },
  {
    id: "snacks",
    name: "Korean Snacks",
    hangul: "간식",
    blurb: "Corndog, hottang & odeng hangat.",
    cover: "hottang-full-mozza",
  },
  {
    id: "other",
    name: "Other Food",
    hangul: "음식",
    blurb: "Kimbab, ayam, dakbal & lainnya.",
    cover: "kimbab-beef-bulgogi",
  },
  {
    id: "combo",
    name: "Combo",
    hangul: "콤보",
    blurb: "Paket hemat, lebih untung!",
    cover: "combo-1",
  },
  {
    id: "drinks",
    name: "Drinks",
    hangul: "음료",
    blurb: "Segarkan harimu.",
    cover: "matcha-latte",
  },
];

const one = (price: number): Variant[] => [{ label: "Regular", price }];

export const MENU: MenuItem[] = [
  // Teokpokki
  { id: "teokpokki-classic", name: "Teokpokki Classic", hangul: "떡볶이", category: "teokpokki", img: "teokpokki-classic", badge: "Best Seller", variants: [{ label: "Medium", price: 15000 }, { label: "Large", price: 22000 }] },
  { id: "teokpokki-carbonara", name: "Teokpokki Carbonara", hangul: "까르보나라 떡볶이", category: "teokpokki", img: "teokpokki-carbonara", variants: [{ label: "Medium", price: 16000 }, { label: "Large", price: 25000 }] },
  { id: "teokpokki-rose", name: "Teokpokki Rosé", hangul: "로제 떡볶이", category: "teokpokki", img: "teokpokki-rose", badge: "Best Seller", variants: [{ label: "Medium", price: 17000 }, { label: "Large", price: 27000 }] },
  { id: "teokpokki-mozza", name: "Teokpokki Mozza", hangul: "모짜렐라 떡볶이", category: "teokpokki", img: "teokpokki-mozza", variants: [{ label: "Medium", price: 22000 }, { label: "Large", price: 30000 }] },
  { id: "teokpokki-mala-rose", name: "Teokpokki Mala Rosé", hangul: "마라 로제 떡볶이", category: "teokpokki", img: "teokpokki-mala-rose", badge: "Pedas Favorit", variants: [{ label: "Large", price: 32000 }, { label: "Extra Large", price: 58000 }] },
  { id: "teokpokki-party", name: "Teokpokki Party", hangul: "파티 떡볶이", category: "teokpokki", img: "teokpokki-mozza", note: "Untuk 3–4 orang, extra topping mozzarella", variants: one(75000) },

  // Dimsum
  { id: "dimsum-original", name: "Dimsum Original", hangul: "딤섬", category: "dimsum", img: "dimsum-original", variants: [{ label: "Isi 6", price: 20000 }] },
  { id: "dimsum-carbonara", name: "Dimsum Carbonara", hangul: "까르보나라 딤섬", category: "dimsum", img: "dimsum-carbonara", variants: [{ label: "Isi 3", price: 15000 }, { label: "Isi 6", price: 27000 }] },
  { id: "dimsum-mentai", name: "Dimsum Mentai", hangul: "멘타이 딤섬", category: "dimsum", img: "dimsum-mentai", variants: [{ label: "Isi 3", price: 15000 }, { label: "Isi 6", price: 27000 }] },
  { id: "dimsum-gochujang", name: "Dimsum Gochujang", hangul: "고추장 딤섬", category: "dimsum", img: "dimsum-gochujang", variants: [{ label: "Isi 3", price: 15000 }, { label: "Isi 6", price: 27000 }] },
  { id: "dimsum-mix", name: "Dimsum Mix", hangul: "믹스 딤섬", category: "dimsum", img: "dimsum-mix", note: "Gochujang, mentai & carbonara", variants: [{ label: "Isi 6", price: 27000 }] },
  { id: "dimsum-party", name: "Dimsum Party", hangul: "파티 딤섬", category: "dimsum", img: "dimsum-party", variants: [{ label: "Isi 16", price: 75000 }] },

  // Korean snacks
  { id: "corndog-original", name: "Corndog Original", hangul: "핫도그", category: "snacks", img: "corndog-original", variants: one(12000) },
  { id: "corndog-half-mozza", name: "Corndog Half Mozza", hangul: "반반 모짜 핫도그", category: "snacks", img: "corndog-half-mozza", variants: one(18000) },
  { id: "corndog-full-mozza", name: "Corndog Full Mozza", hangul: "모짜 핫도그", category: "snacks", img: "corndog-full-mozza", variants: one(23000) },
  { id: "hottang-original", name: "Hottang Original", hangul: "감자 핫도그", category: "snacks", img: "hottang-original", variants: one(18000) },
  { id: "hottang-half-mozza", name: "Hottang Half Mozza", hangul: "반반 감자 핫도그", category: "snacks", img: "hottang-half-mozza", variants: one(23000) },
  { id: "hottang-full-mozza", name: "Hottang Full Mozza", hangul: "모짜 감자 핫도그", category: "snacks", img: "hottang-full-mozza", variants: one(29000) },
  { id: "odeng-classic", name: "Odeng Classic", hangul: "어묵", category: "snacks", img: "odeng-classic", variants: [{ label: "Per tusuk", price: 8000 }] },
  { id: "odeng-spicy", name: "Odeng Spicy", hangul: "매운 어묵", category: "snacks", img: "odeng-spicy", variants: [{ label: "Per tusuk", price: 9000 }] },

  // Other food
  { id: "gimmari", name: "Gimmari", hangul: "김말이", category: "other", img: "gimmari", variants: one(15000) },
  { id: "mandu", name: "Mandu", hangul: "만두", category: "other", img: "mandu", variants: one(15000) },
  { id: "dakbal", name: "Dakbal", hangul: "닭발", category: "other", img: "dakbal", badge: "Baru", variants: one(16000) },
  { id: "spicy-wings", name: "Spicy Wings", hangul: "매운 날개", category: "other", img: "spicy-wings", badge: "Baru", variants: one(28000) },
  { id: "kimbab-classic", name: "Kimbab Classic", hangul: "김밥", category: "other", img: "kimbab-classic", variants: one(23000) },
  { id: "kimbab-beef-bulgogi", name: "Kimbab Beef Bulgogi", hangul: "불고기 김밥", category: "other", img: "kimbab-beef-bulgogi", variants: one(30000) },
  { id: "kimbab-mix-buldak", name: "Kimbab Mix Buldak", hangul: "불닭 김밥", category: "other", img: "kimbab-mix-buldak", variants: one(22000) },
  { id: "buldak", name: "Buldak", hangul: "불닭", category: "other", img: "buldak", variants: one(21000) },

  // Combo
  { id: "combo-1", name: "Combo 1", hangul: "콤보 1", category: "combo", img: "combo-1", badge: "Hemat 5rb", note: "Teokpokki Classic Medium + Corndog Original + Iced Tea", variants: [{ label: "Regular", price: 27000, was: 32000 }] },
  { id: "combo-2", name: "Combo 2", hangul: "콤보 2", category: "combo", img: "combo-2", badge: "Hemat 6rb", note: "Teokpokki Classic Medium + Corndog Half Mozza + Iced Tea", variants: [{ label: "Regular", price: 32000, was: 38000 }] },
  { id: "combo-3", name: "Combo 3", hangul: "콤보 3", category: "combo", img: "combo-3", badge: "Hemat 5rb", note: "Teokpokki Classic Medium + Dimsum Mentai Medium + Iced Tea", variants: [{ label: "Regular", price: 30000, was: 35000 }] },
  { id: "combo-party", name: "Combo Party", hangul: "파티 콤보", category: "combo", img: "combo-party", badge: "Hemat 25rb", note: "Teokpokki Party + Dimsum Party + 4 Iced Tea", variants: [{ label: "Regular", price: 145000, was: 170000 }] },

  // Drinks
  { id: "iced-tea", name: "Iced Tea", hangul: "아이스티", category: "drinks", img: "iced-tea", variants: one(5000) },
  { id: "lemon-tea", name: "Lemon Tea", hangul: "레몬티", category: "drinks", img: "lemon-tea", variants: one(8000) },
  { id: "matcha-latte", name: "Matcha Latte", hangul: "말차 라떼", category: "drinks", img: "matcha-latte", badge: "Favorit", variants: one(15000) },
  { id: "mineral-water", name: "Mineral Water", hangul: "생수", category: "drinks", img: "mineral-water", variants: one(5000) },
];

export const TOPPINGS: { id: string; name: string; price: number }[] = [
  { id: "extra-half-cheese", name: "Extra Half Cheese", price: 2000 },
  { id: "extra-cheese", name: "Extra Cheese", price: 4000 },
  { id: "extra-mozza", name: "Extra Mozza", price: 8000 },
  { id: "extra-odeng", name: "Extra Odeng", price: 5000 },
  { id: "extra-sausage", name: "Extra Sausage", price: 5000 },
  { id: "extra-teok", name: "Extra Teok", price: 10000 },
  { id: "chili-oil", name: "Chili Oil", price: 2000 },
];

/** Ranked best sellers ("Paling Laris") as published by the brand. */
export const BEST_SELLERS: { id: string; label: string }[] = [
  { id: "teokpokki-classic", label: "Teokpokki Classic" },
  { id: "teokpokki-rose", label: "Teokpokki Rosé" },
  { id: "corndog-original", label: "Corndog" },
  { id: "teokpokki-mala-rose", label: "Teokpokki Mala Rosé" },
  { id: "matcha-latte", label: "Matcha Latte" },
];

export function getItem(id: string): MenuItem | undefined {
  return MENU.find((m) => m.id === id);
}

export function startingPrice(item: MenuItem): number {
  return Math.min(...item.variants.map((v) => v.price));
}

export function itemsIn(category: CategoryId): MenuItem[] {
  return MENU.filter((m) => m.category === category);
}
