export const Marquee = () => {
  const items = [
    "Honda Yetkili Tecrübe",
    "Orijinal Yedek Parça",
    "Şeffaf Fiyat",
    "Usta Kadro",
    "Dijital Diagnostik",
    "Garantili İşçilik",
    "Randevulu Servis",
  ];
  const line = [...items, ...items];

  return (
    <div
      data-testid="marquee-band"
      className="border-y border-[#E5E5E5] py-6 overflow-hidden bg-white"
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {line.map((t, i) => (
          <div key={i} className="flex items-center gap-10 px-10">
            <span className="font-heading text-2xl md:text-3xl font-light tracking-tight uppercase">
              {t}
            </span>
            <span className="w-2 h-2 bg-[#CC0000]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
