import { BRAND } from "@/lib/brand";
import { brandImg } from "@/lib/food-images";

export function SiteFooter() {
  return <footer className="profile-footer">
    <div className="footer-main">
      <div className="footer-brand"><img src={brandImg.wordmark} alt="Haengbokki" /><p>Sharing Happiness</p><span>Jajanan Korea halal dari Sukabumi.</span></div>
      <div><h3>Temukan kami</h3><p>{BRAND.address}</p><p>Buka setiap hari · {BRAND.hoursLabel}</p><a href={BRAND.links.maps} target="_blank" rel="noreferrer">Petunjuk arah ↗</a></div>
      <div><h3>Info</h3><a href="/catering">Event Catering</a><a href="https://haengbokki.pages.dev/" target="_blank" rel="noreferrer">Menu & Harga</a></div>
      <div><h3>Ikuti cerita kami</h3><a href={BRAND.links.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={BRAND.links.tiktok} target="_blank" rel="noreferrer">TikTok</a><a href={`https://wa.me/${BRAND.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Haengbokki · {BRAND.handle}</span><span>Sharing Happiness</span></div>
  </footer>;
}
