import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";

const HOURS = [
  { day: "Pazartesi — Cuma", time: "08:30 — 19:00" },
  { day: "Cumartesi", time: "09:00 — 17:00" },
  { day: "Pazar", time: "Kapalı" },
];

export const Contact = () => {
  return (
    <section
      id="iletisim"
      data-testid="contact-section"
      className="relative bg-[#0A0A0A] text-white py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-[#CC0000] mb-10">
          <span className="ticker-dot" />
          <span>[ 04 · İletişim ]</span>
        </div>

        <h2
          data-testid="contact-title"
          className="reveal font-heading font-light tracking-[-0.03em] uppercase leading-[0.9] text-5xl md:text-7xl lg:text-8xl max-w-5xl"
        >
          Aracınızı
          <br />
          emin ellere
          <br />
          <span className="text-white/40">bırakın</span>
          <span className="text-[#CC0000]">.</span>
        </h2>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Left — info */}
          <div className="md:col-span-5 space-y-10">
            {/* Address */}
            <div data-testid="contact-address" className="space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                <MapPin size={14} strokeWidth={1.5} />
                Adres
              </div>
              <p className="font-heading text-2xl md:text-3xl font-light leading-tight">
                Kadıköy Sanayi Sitesi
                <br />
                Blok 14, No: 28
                <br />
                34710 Kadıköy / İstanbul
              </p>
            </div>

            {/* Phone */}
            <a
              href="tel:+902125550101"
              data-testid="contact-phone"
              className="group flex items-start justify-between border-t border-white/15 pt-6 hover:border-[#CC0000] transition-colors duration-500"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                  <Phone size={14} strokeWidth={1.5} />
                  Telefon
                </div>
                <div className="font-heading text-2xl md:text-3xl font-light">
                  +90 212 555 01 01
                </div>
              </div>
              <ArrowUpRight
                size={22}
                strokeWidth={1.5}
                className="mt-6 text-white/60 transition-all duration-500 group-hover:text-[#CC0000] group-hover:rotate-45"
              />
            </a>

            {/* Email */}
            <a
              href="mailto:info@gonulotomotiv.com"
              data-testid="contact-email"
              className="group flex items-start justify-between border-t border-white/15 pt-6 hover:border-[#CC0000] transition-colors duration-500"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
                  <Mail size={14} strokeWidth={1.5} />
                  E-posta
                </div>
                <div className="font-heading text-2xl md:text-3xl font-light">
                  info@gonulotomotiv.com
                </div>
              </div>
              <ArrowUpRight
                size={22}
                strokeWidth={1.5}
                className="mt-6 text-white/60 transition-all duration-500 group-hover:text-[#CC0000] group-hover:rotate-45"
              />
            </a>
          </div>

          {/* Right — hours + map */}
          <div className="md:col-span-7 space-y-10">
            {/* Hours */}
            <div data-testid="contact-hours" className="border-t border-white/15 pt-6">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white/50 mb-6">
                <Clock size={14} strokeWidth={1.5} />
                Çalışma Saatleri
              </div>
              <ul>
                {HOURS.map((h) => (
                  <li
                    key={h.day}
                    className="row-hover flex items-center justify-between py-5 border-b border-white/10 text-base md:text-lg"
                  >
                    <span className="font-medium">{h.day}</span>
                    <span className="font-mono text-sm md:text-base tracking-wider">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map placeholder */}
            <div
              data-testid="contact-map"
              className="relative border border-white/15 h-[280px] md:h-[360px] overflow-hidden"
            >
              <iframe
                title="Gönül Otomotiv Konum"
                src="https://www.openstreetmap.org/export/embed.html?bbox=29.02%2C40.98%2C29.07%2C41.01&layer=mapnik"
                className="w-full h-full grayscale contrast-125 opacity-80"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-white text-black px-3 py-2 text-[10px] font-mono tracking-[0.25em] uppercase flex items-center gap-2">
                <span className="ticker-dot" />
                Kadıköy Atölye
              </div>
              <div className="absolute bottom-4 right-4">
                <a
                  href="https://www.google.com/maps?q=Kadık%C3%B6y+Sanayi+Sitesi+%C4%B0stanbul"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-map-cta"
                  className="group inline-flex items-center gap-2 bg-[#CC0000] text-white px-4 py-3 text-[11px] font-medium uppercase tracking-[0.22em]"
                >
                  <span>Yol Tarifi Al</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:rotate-45"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 md:mt-32 pt-10 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-[#CC0000]" />
            <span className="font-heading font-semibold tracking-tight uppercase text-sm">
              Gönül Otomotiv
            </span>
          </div>
          <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-white/50">
            © 2025 — Tüm Hakları Saklıdır · Honda Servis Uzmanı
          </div>
        </div>
      </div>

      {/* Oversize background type */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 md:-bottom-20 left-0 right-0 font-heading font-light tracking-tighter uppercase text-white/[0.035] leading-none text-[28vw] md:text-[20vw] select-none"
      >
        Honda
      </div>
    </section>
  );
};

export default Contact;
