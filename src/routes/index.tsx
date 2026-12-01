import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BRAND, REVIEWS, whatsappLink } from "@/lib/brand";
import { CATERING } from "@/lib/catering";
import { foodImg, placeImg, brandImg } from "@/lib/food-images";

const ORDER_URL = "https://haengbokki.pages.dev/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Haengbokki — Sharing Happiness · Jajanan Korea Halal Sukabumi" },
      { name: "description", content: "Jajanan Korea halal, dimasak fresh tiap hari di Sukabumi. Kenalan dengan Haengbokki, ruang makan, dan layanan catering kami." },
    ],
  }),
  component: Home,
});

const categories = [
  { title: "Teokpokki", desc: "Tteok kenyal dengan saus khas Haengbokki.", img: foodImg["teokpokki-mozza"], alt: "Teokpokki Mozza" },
  { title: "Korean Snacks", desc: "Corndog, odeng, dan hottang.", img: foodImg["corndog-full-mozza"], alt: "Corndog mozzarella" },
  { title: "Dimsum", desc: "Dimsum dengan pilihan rasa favorit.", img: foodImg["dimsum-original"], alt: "Dimsum" },
  { title: "Kimbab & Rice Bowl", desc: "Pilihan nasi dan kimbab buat makan kenyang.", img: foodImg["kimbab-beef-bulgogi"], alt: "Kimbab beef bulgogi" },
  { title: "Dakbal", desc: "Menu pedas buat yang suka tantangan.", img: foodImg.dakbal, alt: "Dakbal" },
  { title: "Minuman", desc: "Teman santai buat jajanan Korea kamu.", img: foodImg["matcha-latte"], alt: "Matcha latte" },
];

function Home() {
  return (
    <>
      <section id="top" className="profile-hero">
        <div className="profile-hero-photo">
          <img src={foodImg["teokpokki-mozza"]} alt="Teokpokki Mozza Haengbokki" />
          <span className="hero-photo-note">Jajanan Korea · Sukabumi</span>
        </div>
        <div className="profile-hero-copy">
          <img className="hero-wordmark" src={brandImg.wordmark} alt="Haengbokki" />
          <p className="hero-tagline">Sharing Happiness</p>
          <p className="hero-intro">Jajanan Korea halal, dimasak fresh tiap hari di Sukabumi.</p>
          <a className="btn btn-yellow" href={ORDER_URL} target="_blank" rel="noreferrer">Pesan Sekarang <ArrowUpRight size={17} /></a>
          <a className="hero-down" href="#tentang">Kenalan dulu <ArrowDown size={15} /></a>
        </div>
      </section>

      <section id="tentang" className="section section-meaning">
        <div className="section-kicker">Kenalan dengan Haengbokki</div>
        <h2>Nama yang punya cerita.</h2>
        <div className="meaning-equation"><span>행복</span><b>+</b><span>떡볶이</span><b>=</b><strong>행볶이</strong></div>
        <p>Haengbokki berasal dari gabungan kata <em>haengbok</em> (행복), yang berarti kebahagiaan, dan <em>tteokbokki</em> (떡볶이). Sesederhana itu: berbagi kebahagiaan lewat jajanan Korea.</p>
      </section>

      <section className="section section-story">
        <div className="section-kicker">Perjalanan kami</div>
        <h2>Mulai dari rumah, tumbuh bareng kamu.</h2>
        <div className="timeline">
          <Timeline year="Agustus 2023">Mulai dari PO di rumah dan kantor, lalu jualan lewat Instagram.</Timeline>
          <Timeline year="2023–2025">Ikut CFD setiap Minggu dan berbagai bazar untuk ketemu lebih banyak pelanggan.</Timeline>
          <Timeline year="Desember 2025">Buka kedai di Sport Garden Cipanengah, Sukabumi.</Timeline>
          <Timeline year="2026">Buka ruang makan supaya kamu bisa menikmati jajanan Haengbokki langsung di tempat.</Timeline>
        </div>
      </section>

      <section className="rating-section">
        <div className="rating-inner">
          <div className="rating-score">
            <div className="section-kicker light">Kata pelanggan</div>
            <strong>★ 4,9</strong>
            <span>dari 74 ulasan Google</span>
          </div>
          <div className="rating-quote">
            <div className="stars">★★★★★</div>
            <blockquote>“{REVIEWS[0].quote}”</blockquote>
            <p>— {REVIEWS[0].name}, Google</p>
            <a href={BRAND.links.maps} target="_blank" rel="noreferrer">Lihat semua ulasan <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section halal-section">
        <div>
          <div className="section-kicker">Halal</div>
          <h2>Nyaman jajan, tenang menikmati.</h2>
          <p>Haengbokki menyediakan jajanan Korea halal untuk dinikmati bareng orang-orang tersayang.</p>
        </div>
        <div className="halal-pending">Logo halal resmi<br/><strong>ditambahkan di sini</strong></div>
        <p className="halal-note">Nomor sertifikat halal belum tersedia di file project. Lengkapi menggunakan logo dan nomor resmi sebelum website dipublikasikan.</p>
      </section>

      <section id="menu-andalan" className="section menu-section">
        <div className="section-heading-row">
          <div><div className="section-kicker">Favorit Haengbokki</div><h2>Menu andalan.</h2></div>
          <a className="text-link" href={ORDER_URL} target="_blank" rel="noreferrer">Lihat menu & harga <ArrowUpRight size={17} /></a>
        </div>
        <div className="category-grid">
          {categories.map((item) => <article className="category-item" key={item.title}>
            <img src={item.img} alt={item.alt} loading="lazy" />
            <h3>{item.title}</h3><p>{item.desc}</p>
          </article>)}
        </div>
      </section>

      <section id="ruang-makan" className="dine-section">
        <div className="dine-copy">
          <div className="section-kicker">Mampir, yuk!</div>
          <h2>Ada ruang buat makan bareng.</h2>
          <p>Ruang makan Haengbokki ada di sebelah kedai. Datang, pilih jajanan favoritmu, lalu nikmati langsung di tempat.</p>
          <div className="dine-stats"><div><strong>5</strong><span>meja</span></div><div><strong>20</strong><span>kursi</span></div><div><strong>10.00–20.00</strong><span>WIB · setiap hari</span></div></div>
        </div>
        <div className="dine-photo"><img src={placeImg[2]} alt="Ruang makan Haengbokki" loading="lazy" /><img src={placeImg[0]} alt="Area meja ruang makan Haengbokki" loading="lazy" /></div>
      </section>

      <section id="catering" className="catering-section">
        <div className="section-kicker light">Buat acara kamu</div>
        <h2>Haengbokki datang ke acaramu.</h2>
        <p>Live cooking stall untuk wedding, ulang tahun, private party, gathering, dan acara kantor. Minimal {CATERING.minPax} pax.</p>
        <a className="btn btn-yellow" href="/catering">Kenalan dengan catering <ArrowUpRight size={17} /></a>
      </section>

      <section className="section collab-section">
        <div><div className="section-kicker">Kolaborasi</div><h2>Ada acara atau kebutuhan kantor?</h2><p>Yuk, ngobrol soal bazar, sponsor acara, atau pesanan untuk kantor.</p></div>
        <a className="btn btn-red" href={whatsappLink("Halo Haengbokki, aku mau tanya soal kerja sama event/corporate.")} target="_blank" rel="noreferrer">Hubungi via WhatsApp <ArrowUpRight size={17} /></a>
      </section>

      <section id="kontak" className="location-section">
        <div className="location-copy"><div className="section-kicker light">Mampir ke kedai</div><h2>Ketemu di Sukabumi!</h2><p>{BRAND.address}</p><p>Buka setiap hari <strong>10.00–20.00 WIB</strong></p>
          <div className="location-actions"><a className="btn btn-yellow" href={BRAND.links.maps} target="_blank" rel="noreferrer">Petunjuk arah <ArrowUpRight size={17} /></a><a href={BRAND.links.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={BRAND.links.tiktok} target="_blank" rel="noreferrer">TikTok</a><a href={`https://wa.me/${BRAND.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a></div>
        </div>
        <div className="location-side"><span>HAENGBOKKI</span><strong>Sharing<br/>Happiness.</strong><span>{BRAND.handle}</span></div>
      </section>
    </>
  );
}

function Timeline({ year, children }: { year: string; children: string }) {
  return <div className="timeline-item"><span className="timeline-dot" /><strong>{year}</strong><p>{children}</p></div>;
}
