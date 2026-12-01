import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CATERING, cateringLink, earliestDate, validateCatering, type CateringRequest } from "@/lib/catering";
import { BRAND } from "@/lib/brand";
import { foodImg } from "@/lib/food-images";

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Catering Haengbokki — Live Cooking Stall untuk Acara" },
      { name: "description", content: "Live cooking stall jajanan Korea Haengbokki untuk wedding, ulang tahun, private party, gathering, dan acara kantor. Minimal 100 pax." },
    ],
  }),
  component: CateringPage,
});

function CateringPage() {
  const [req, setReq] = useState<CateringRequest>({ eventType: "", date: "", location: "", pax: CATERING.minPax });
  const [touched, setTouched] = useState(false);
  const [minDate, setMinDate] = useState("");
  useEffect(() => setMinDate(earliestDate(new Date())), []);
  const errors = useMemo(() => validateCatering(req, new Date()), [req]);
  const err = (key: keyof CateringRequest) => touched ? errors[key] : undefined;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (Object.keys(errors).length) return;
    window.open(cateringLink(req), "_blank", "noopener,noreferrer");
  }

  return <div id="catering" className="catering-page">
    <section className="catering-hero">
      <div className="catering-hero-copy">
        <div className="section-kicker light">Event Catering · Haengbokki</div>
        <h1>Jajanan Korea buat acara spesialmu.</h1>
        <p>Live cooking stall Haengbokki untuk wedding, ulang tahun, private party, gathering, dan acara kantor.</p>
        <p className="catering-minimum">Minimal {CATERING.minPax} pax · Area Sukabumi & sekitarnya</p>
      </div>
      <img src={foodImg["teokpokki-mozza"]} alt="Teokpokki Mozza untuk catering Haengbokki" />
    </section>

    <section className="catering-details">
      <div className="catering-provides">
        <div className="section-kicker">Biar kami yang siapin</div>
        <h2>Datang, masak, dan sajikan langsung.</h2>
        <p>Tim Haengbokki hadir di lokasi acara dan menyajikan jajanan Korea dalam kondisi hangat.</p>
        <ul>{CATERING.provides.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
        <h3>Jenis acara</h3>
        <div className="event-tags">{CATERING.events.map((event) => <span key={event}>{event}</span>)}</div>
        <h3>Ketentuan</h3>
        <ul className="terms-list">{CATERING.terms.map((term) => <li key={term}><Check size={17} />{term}</li>)}</ul>
      </div>
      <form className="catering-form" onSubmit={submit} noValidate>
        <div className="section-kicker">Mulai ngobrol</div>
        <h2>Ceritain acaramu.</h2>
        <p>Isi detail singkat ini. Nanti kamu akan diarahkan ke WhatsApp Haengbokki untuk konsultasi.</p>
        <label>Jenis acara
          <select value={req.eventType} onChange={(e) => setReq((current) => ({ ...current, eventType: e.target.value }))} aria-invalid={!!err("eventType")}>
            <option value="">Pilih jenis acara</option>
            {CATERING.events.map((event) => <option key={event} value={event}>{event}</option>)}
          </select>
          {err("eventType") && <small>{err("eventType")}</small>}
        </label>
        <div className="form-row">
          <label>Tanggal acara
            <input type="date" min={minDate || undefined} value={req.date} onChange={(e) => setReq((current) => ({ ...current, date: e.target.value }))} aria-invalid={!!err("date")} />
            {err("date") && <small>{err("date")}</small>}
          </label>
          <label>Jumlah tamu (pax)
            <input type="number" min={CATERING.minPax} step={10} value={Number.isNaN(req.pax) ? "" : req.pax} onChange={(e) => setReq((current) => ({ ...current, pax: e.target.valueAsNumber }))} aria-invalid={!!err("pax")} />
            {err("pax") && <small>{err("pax")}</small>}
          </label>
        </div>
        <label>Lokasi acara
          <input value={req.location} onChange={(e) => setReq((current) => ({ ...current, location: e.target.value }))} placeholder="Nama gedung / alamat acara" aria-invalid={!!err("location")} />
          {err("location") && <small>{err("location")}</small>}
        </label>
        <button type="submit" className="btn btn-red catering-submit">Konsultasi via WhatsApp <ArrowUpRight size={17} /></button>
        <span className="form-note">Booking minimal H-{CATERING.minDaysAhead} · WhatsApp {BRAND.whatsappDisplay}</span>
      </form>
    </section>
  </div>;
}
