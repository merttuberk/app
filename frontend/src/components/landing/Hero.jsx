import { ArrowUpRight } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-[120px] md:pt-[140px] pb-20 md:pb-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top meta row */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.25em] text-[#868E96] mb-14 md:mb-20">
          <span data-testid="hero-meta-est" className="hidden md:inline">
            EST. 1998 — İstanbul, TR
          </span>
          <span className="flex items-center gap-3">
            <span className="ticker-dot" />
            <span>Yetkili Servis Standartları</span>
          </span>
          <span data-testid="hero-meta-code" className="hidden md:inline">
            [ H · 001 ]
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Headline */}
          <div className="md:col-span-8">
            <h1
              data-testid="hero-headline"
              className="font-heading font-light uppercase tracking-[-0.04em] leading-[0.88] text-[52px] sm:text-[72px] md:text-[104px] lg:text-[136px] text-[#0A0A0A]"
            >
              <span className="block reveal">Honda'nız</span>
              <span className="block reveal" style={{ transitionDelay: "120ms" }}>
                için tek
              </span>
              <span
                className="block reveal"
                style={{ transitionDelay: "240ms" }}
              >
                <span className="relative inline-block">
                  adres<span className="text-[#CC0000]">.</span>
                </span>
              </span>
            </h1>
          </div>

          {/* Right column description */}
          <div className="md:col-span-4 md:pt-6 space-y-8">
            <p
              data-testid="hero-sub"
              className="reveal text-[15px] md:text-base leading-relaxed text-[#495057] max-w-sm"
            >
              Gönül Otomotiv, Honda marka araçlara özel periyodik bakım,
              mekanik onarım ve kaporta/boya hizmetleri sunar. Orijinal parça,
              usta işçilik ve şeffaf fiyatlandırma ile aracınızı ilk günkü
              performansında tutar.
            </p>

            <div
              className="reveal flex flex-col gap-4"
              style={{ transitionDelay: "120ms" }}
            >
              <a
                href="#hizmetler"
                data-testid="hero-cta-services"
                className="group inline-flex items-center justify-between border border-[#0A0A0A] px-5 py-4 text-[12px] font-medium uppercase tracking-[0.22em] hover:bg-[#0A0A0A] hover:text-white transition-all duration-500"
              >
                <span>Hizmetleri İncele</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:rotate-45"
                />
              </a>
              <a
                href="#iletisim"
                data-testid="hero-cta-contact"
                className="group inline-flex items-center justify-between border border-[#E5E5E5] px-5 py-4 text-[12px] font-medium uppercase tracking-[0.22em] hover:border-[#CC0000] hover:text-[#CC0000] transition-all duration-500"
              >
                <span>Konum &amp; İletişim</span>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-500 group-hover:rotate-45"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Image band */}
        <div className="mt-16 md:mt-24 grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 md:col-span-8 img-zoom relative">
            <img
              src="https://images.unsplash.com/photo-1775962218264-1d9dff668671?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwzfHxob25kYSUyMGNhciUyMHNlcnZpY2UlMjBtZWNoYW5pYyUyMHByZW1pdW18ZW58MHx8fHwxNzc4MDY1MTc2fDA&ixlib=rb-4.1.0&q=85"
              alt="Honda direksiyon"
              className="w-full h-[320px] md:h-[520px] object-cover"
              data-testid="hero-image-main"
            />
            <div className="absolute left-4 bottom-4 flex items-center gap-2 bg-white/95 px-3 py-2 text-[10px] font-mono tracking-[0.2em] uppercase">
              <span className="ticker-dot" />
              <span>Honda Uzmanı</span>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 flex flex-col gap-4 md:gap-6">
            <div className="img-zoom">
              <img
                src="https://images.unsplash.com/photo-1561648179-15236abfd4b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxob25kYSUyMGNhciUyMHNlcnZpY2UlMjBtZWNoYW5pYyUyMHByZW1pdW18ZW58MHx8fHwxNzc4MDY1MTc2fDA&ixlib=rb-4.1.0&q=85"
                alt="Far detayı"
                className="w-full h-[200px] md:h-[248px] object-cover"
                data-testid="hero-image-secondary"
              />
            </div>
            <div className="border border-[#E5E5E5] p-6 flex-1 flex flex-col justify-between">
              <div className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#868E96]">
                25+ Yıl
              </div>
              <div className="mt-4">
                <div className="font-heading text-4xl md:text-5xl font-light tracking-tight">
                  12.400+
                </div>
                <div className="mt-2 text-[12px] uppercase tracking-[0.2em] text-[#495057]">
                  Servis Edilen Araç
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
