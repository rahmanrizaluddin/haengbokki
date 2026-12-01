import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Menu as MenuIcon, X, ArrowUpRight } from "lucide-react";
import { brandImg } from "@/lib/food-images";

const ORDER_URL = "https://haengbokki.pages.dev/";
const NAV = [
  { id: "tentang", label: "Tentang" },
  { id: "ruang-makan", label: "Ruang Makan" },
  { id: "catering", label: "Catering" },
  { id: "kontak", label: "Kontak" },
];

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [active, setActive] = useState("tentang");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setActive("tentang");
    const sections = NAV.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const goTo = (id: string) => {
    setOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (pathname !== "/") {
      window.location.assign(`/#${id}`);
    }
  };

  return (
    <header className="profile-header">
      <div className="awning-stripe" aria-hidden />
      <div className="header-inner">
        <a href="/" className="header-logo" aria-label="Haengbokki — beranda"><img src={brandImg.wordmark} alt="Haengbokki" /></a>
        <span className="mobile-current">{NAV.find((item) => item.id === active)?.label ?? "Tentang"}</span>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV.map((item) => <button key={item.id} onClick={() => goTo(item.id)} className={active === item.id ? "active" : ""}>{item.label}</button>)}
        </nav>
        <div className="header-actions">
          <a className="header-order" href={ORDER_URL} target="_blank" rel="noreferrer">Pesan Sekarang <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"}>{open ? <X /> : <MenuIcon />}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Navigasi mobile">
        {NAV.map((item) => <button key={item.id} onClick={() => goTo(item.id)}>{item.label}</button>)}
      </nav>}
    </header>
  );
}
