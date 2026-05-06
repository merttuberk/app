import { ArrowUpRight, Wrench, Cog, SprayCan, Package, Cpu } from "lucide-react";

const SERVICES = [
  {
    id: "periyodik",
    index: "01",
    title: "Periyodik Bakım",
    desc: "Honda üretici standartlarında yağ, filtre ve kontrol işlemleri. Her km için kayıtlı servis geçmişi.",
    span: "col-span-12 md:col-span-8 md:row-span-2",
    image:
      "https://images.pexels.com/photos/5276374/pexels-photo-5276374.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    big: true,
    Icon: Wrench,
  },
  {
    id: "motor",
    index: "02",
    title: "Motor Tamiri",
    desc: "Rektifiye, triger, turbo ve kompleks mekanik onarımlar.",
    span: "col-span-12 md:col-span-4",
    image:
      "https://images.unsplash.com/photo-1646527825109-76a811515a91?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHw0fHxob25kYSUyMGNhciUyMHNlcnZpY2UlMjBtZWNoYW5pYyUyMHByZW1pdW18ZW58MHx8fHwxNzc4MDY1MTc2fDA&ixlib=rb-4.1.0&q=85",
    Icon: Cog,
  },
  {
    id: "kaporta",
    index: "03",
    title: "Kaporta & Boya",
    desc: "PDR, çekme, kaynaklı onarım ve tam kabin boya hizmeti.",
    span: "col-span-12 md:col-span-4",
    image:
      "https://images.unsplash.com/photo-1561648179-15236abfd4b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxob25kYSUyMGNhciUyMHNlcnZpY2UlMjBtZWNoYW5pYyUyMHByZW1pdW18ZW58MHx8fHwxNzc4MDY1MTc2fDA&ixlib=rb-4.1.0&q=85",
    Icon: SprayCan,
  },
  {
    id: "parca",
    index: "04",
    title: "Yedek Parça",
    desc: "Orijinal ve OEM yedek parça temini, aynı gün teslim.",
    span: "col-span-12 md:col-span-6",
    Icon: Package,
  },
  {
    id: "diagnostik",
    index: "05",
    title: "Diagnostik",
    desc: "Honda HDS uyumlu cihazlarla elektronik arıza tespiti.",
    span: "col-span-12 md:col-span-6",
    image:
      "https://images.unsplash.com/photo-1770656505767-32ed52b1a8ca?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHxjYXIlMjBtZWNoYW5pYyUyMHdvcmtpbmd8ZW58MHx8fHwxNzc4MDY1MTkzfDA&ixlib=rb-4.1.0&q=85",
    Icon: Cpu,
  },
];

export const Services = () => {
  return (
    <section
      id="hizmetler"
      data-testid="services-section"
      className="py-24 md:py-36 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-16 md:mb-24">
          <div className="md:col-span-5">
            <div className="reveal text-[11px] font-mono uppercase tracking-[0.25em] text-[#CC0000] mb-6">
              <span className="ticker-dot mr-3" />
              [ 02 · Hizmetlerimiz ]
            </div>
            <h2
              data-testid="services-title"
              className="reveal font-heading font-light tracking-[-0.02em] uppercase text-4xl md:text-5xl lg:text-6xl leading-[0.95]"
            >
              Uzmanlık gerektiren her iş tek çatı altında.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-4">
            <p
              className="reveal text-base leading-relaxed text-[#495057]"
              style={{ transitionDelay: "100ms" }}
            >
              Honda modellerine özgü teknik bilgi, orijinal yedek parça tedariği
              ve usta kadromuzla; aracınızın her ayrıntısını aynı titizlikle
              ele alırız. Küçük bir filtre değişiminden kompleks motor
              revizyonuna kadar — işin ehline.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[220px]">
          {SERVICES.map((s) => {
            const Icon = s.Icon;
            return (
              <article
                key={s.id}
                data-testid={`service-card-${s.id}`}
                className={`${s.span} reveal group relative border border-[#E5E5E5] bg-white overflow-hidden hover:border-[#CC0000] transition-colors duration-500`}
              >
                {s.image && (
                  <div className="absolute inset-0 img-zoom">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  </div>
                )}

                <div
                  className={`relative h-full p-6 md:p-8 flex flex-col justify-between ${
                    s.image ? "text-white" : "text-[#0A0A0A]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`text-[10px] font-mono tracking-[0.3em] uppercase ${
                        s.image ? "text-white/70" : "text-[#868E96]"
                      }`}
                    >
                      {s.index} / 05
                    </div>
                    <div
                      className={`w-10 h-10 flex items-center justify-center border ${
                        s.image
                          ? "border-white/50 text-white"
                          : "border-[#E5E5E5] text-[#0A0A0A] group-hover:border-[#CC0000] group-hover:text-[#CC0000]"
                      } transition-colors duration-500`}
                    >
                      <Icon size={18} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div>
                    <h3
                      className={`font-heading font-medium tracking-tight ${
                        s.big ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed max-w-md ${
                        s.image ? "text-white/85" : "text-[#495057]"
                      }`}
                    >
                      {s.desc}
                    </p>

                    <div
                      className={`mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] ${
                        s.image ? "text-white" : "text-[#0A0A0A]"
                      }`}
                    >
                      <span>Detay</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.5}
                        className="transition-transform duration-500 group-hover:rotate-45"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
