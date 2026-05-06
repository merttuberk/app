import { ArrowUpRight } from "lucide-react";

const METRICS = [
  { value: "25+", label: "Yıllık Tecrübe" },
  { value: "100%", label: "Orijinal Parça" },
  { value: "24s", label: "Ortalama Teslim" },
  { value: "4.9", label: "Müşteri Puanı" },
];

export const About = () => {
  return (
    <section
      id="hakkimizda"
      data-testid="about-section"
      className="py-24 md:py-36 bg-[#FAFAFA] border-y border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left — image */}
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="img-zoom">
              <img
                src="https://images.pexels.com/photos/8478222/pexels-photo-8478222.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Usta araç üzerinde çalışıyor"
                data-testid="about-image"
                className="gs-on-hover w-full h-[420px] md:h-[620px] object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-[#868E96]">
              <span>Atölye — Kadıköy</span>
              <span>[ 03 · 2025 ]</span>
            </div>
          </div>

          {/* Right — content */}
          <div className="md:col-span-6 order-1 md:order-2">
            <div className="reveal text-[11px] font-mono uppercase tracking-[0.25em] text-[#CC0000] mb-6">
              <span className="ticker-dot mr-3" />
              [ 03 · Hakkımızda ]
            </div>
            <h2
              data-testid="about-title"
              className="reveal font-heading font-light tracking-[-0.03em] uppercase leading-[0.92] text-4xl md:text-6xl lg:text-7xl"
            >
              Ustalıktan
              <br />
              gelen
              <br />
              <span className="italic font-extralight">güven</span>
              <span className="text-[#CC0000]">.</span>
            </h2>

            <div
              className="reveal mt-10 space-y-6 text-[15px] leading-relaxed text-[#495057] max-w-xl"
              style={{ transitionDelay: "80ms" }}
            >
              <p>
                1998 yılında küçük bir atölye olarak başladığımız yolculuğumuzu;
                bugün tamamı Honda markasına adanmış, sertifikalı bir servise
                dönüştürdük. Bir otomobil bizim için yalnızca bir makine değil —
                sahibinin hayat ritminin parçasıdır.
              </p>
              <p>
                Dijital diagnostik cihazlarımız, orijinal parça anlaşmalarımız
                ve her biri fabrika eğitimi almış ekibimizle; her Honda'yı
                tanıdığımız bir araç gibi ele alırız. Söz verdiğimiz zaman
                teslim eder, söz verdiğimiz ücreti değiştirmeyiz.
              </p>
            </div>

            {/* Metrics */}
            <div
              className="reveal mt-12 grid grid-cols-2 gap-px bg-[#E5E5E5] border border-[#E5E5E5]"
              style={{ transitionDelay: "160ms" }}
            >
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  data-testid={`about-metric-${m.label}`}
                  className="bg-white p-6 md:p-8"
                >
                  <div className="font-heading text-4xl md:text-5xl font-light tracking-tight">
                    {m.value}
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-[#495057]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#iletisim"
              data-testid="about-cta"
              className="reveal mt-10 group inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.25em] border-b border-[#0A0A0A] pb-2 hover:text-[#CC0000] hover:border-[#CC0000] transition-colors duration-500"
              style={{ transitionDelay: "240ms" }}
            >
              <span>Atölyemizi Ziyaret Edin</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-500 group-hover:rotate-45"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
