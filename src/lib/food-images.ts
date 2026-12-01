
import buldak from "@/assets/food/buldak.webp.asset.json";
import combo1 from "@/assets/food/combo-1.webp.asset.json";
import combo2 from "@/assets/food/combo-2.webp.asset.json";
import combo3 from "@/assets/food/combo-3.webp.asset.json";
import comboParty from "@/assets/food/combo-party.webp.asset.json";
import corndogFull from "@/assets/food/corndog-full-mozza.webp.asset.json";
import corndogHalf from "@/assets/food/corndog-half-mozza.webp.asset.json";
import corndogOriginal from "@/assets/food/corndog-original.webp.asset.json";
import dakbal from "@/assets/food/dakbal.webp.asset.json";
import dimsumCarbonara from "@/assets/food/dimsum-carbonara.webp.asset.json";
import dimsumGochujang from "@/assets/food/dimsum-gochujang.webp.asset.json";
import dimsumMentai from "@/assets/food/dimsum-mentai.webp.asset.json";
import dimsumMix from "@/assets/food/dimsum-mix.webp.asset.json";
import dimsumOriginal from "@/assets/food/dimsum-original.webp.asset.json";
import dimsumParty from "@/assets/food/dimsum-party.webp.asset.json";
import gimmari from "@/assets/food/gimmari.webp.asset.json";
import hottangFull from "@/assets/food/hottang-full-mozza.webp.asset.json";
import hottangHalf from "@/assets/food/hottang-half-mozza.webp.asset.json";
import hottangOriginal from "@/assets/food/hottang-original.webp.asset.json";
import icedTea from "@/assets/food/iced-tea.webp.asset.json";
import kimbabBulgogi from "@/assets/food/kimbab-beef-bulgogi.webp.asset.json";
import kimbabClassic from "@/assets/food/kimbab-classic.webp.asset.json";
import kimbabBuldak from "@/assets/food/kimbab-mix-buldak.webp.asset.json";
import lemonTea from "@/assets/food/lemon-tea.webp.asset.json";
import mandu from "@/assets/food/mandu.webp.asset.json";
import matchaLatte from "@/assets/food/matcha-latte.webp.asset.json";
import mineralWater from "@/assets/food/mineral-water.webp.asset.json";
import odengClassic from "@/assets/food/odeng-classic.webp.asset.json";
import odengSpicy from "@/assets/food/odeng-spicy.webp.asset.json";
import spicyWings from "@/assets/food/spicy-wings.webp.asset.json";
import teokCarbonara from "@/assets/food/teokpokki-carbonara.webp.asset.json";
import teokClassic from "@/assets/food/teokpokki-classic.webp.asset.json";
import teokMalaRose from "@/assets/food/teokpokki-mala-rose.webp.asset.json";
import teokMozza from "@/assets/food/teokpokki-mozza.webp.asset.json";
import teokRose from "@/assets/food/teokpokki-rose.webp.asset.json";
import dinein1 from "@/assets/place/dinein-1.webp.asset.json";
import dinein2 from "@/assets/place/dinein-2.webp.asset.json";
import dinein3 from "@/assets/place/dinein-3.webp.asset.json";
import dinein4 from "@/assets/place/dinein-4.webp.asset.json";
import mark from "@/assets/brand/haengbokki-mark.png.asset.json";
import wordmark from "@/assets/brand/haengbokki-wordmark.png.asset.json";

const assetUrl = (path: string) =>
  new URL(path, "https://haengbokki-seoul-street-feast.lovable.app").toString();

export const foodImg = {
  buldak: assetUrl(buldak.url),
  "combo-1": assetUrl(combo1.url),
  "combo-2": assetUrl(combo2.url),
  "combo-3": assetUrl(combo3.url),
  "combo-party": assetUrl(comboParty.url),
  "corndog-full-mozza": assetUrl(corndogFull.url),
  "corndog-half-mozza": assetUrl(corndogHalf.url),
  "corndog-original": assetUrl(corndogOriginal.url),
  dakbal: assetUrl(dakbal.url),
  "dimsum-carbonara": assetUrl(dimsumCarbonara.url),
  "dimsum-gochujang": assetUrl(dimsumGochujang.url),
  "dimsum-mentai": assetUrl(dimsumMentai.url),
  "dimsum-mix": assetUrl(dimsumMix.url),
  "dimsum-original": assetUrl(dimsumOriginal.url),
  "dimsum-party": assetUrl(dimsumParty.url),
  gimmari: assetUrl(gimmari.url),
  "hottang-full-mozza": assetUrl(hottangFull.url),
  "hottang-half-mozza": assetUrl(hottangHalf.url),
  "hottang-original": assetUrl(hottangOriginal.url),
  "iced-tea": assetUrl(icedTea.url),
  "kimbab-beef-bulgogi": assetUrl(kimbabBulgogi.url),
  "kimbab-classic": assetUrl(kimbabClassic.url),
  "kimbab-mix-buldak": assetUrl(kimbabBuldak.url),
  "lemon-tea": assetUrl(lemonTea.url),
  mandu: assetUrl(mandu.url),
  "matcha-latte": assetUrl(matchaLatte.url),
  "mineral-water": assetUrl(mineralWater.url),
  "odeng-classic": assetUrl(odengClassic.url),
  "odeng-spicy": assetUrl(odengSpicy.url),
  "spicy-wings": assetUrl(spicyWings.url),
  "teokpokki-carbonara": assetUrl(teokCarbonara.url),
  "teokpokki-classic": assetUrl(teokClassic.url),
  "teokpokki-mala-rose": assetUrl(teokMalaRose.url),
  "teokpokki-mozza": assetUrl(teokMozza.url),
  "teokpokki-rose": assetUrl(teokRose.url),
} as const;

export type FoodImageKey = keyof typeof foodImg;

export const placeImg = [
  assetUrl(dinein1.url),
  assetUrl(dinein2.url),
  assetUrl(dinein3.url),
  assetUrl(dinein4.url),
] as const;

export const brandImg = {
  mark: assetUrl(mark.url),
  wordmark: assetUrl(wordmark.url),
} as const;
