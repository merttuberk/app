import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "#hizmetler", label: "Hizmetler", key: "hizmetler" },
  { href: "#hakkimizda", label: "Hakkımızda", key: "hakkımızda" },
  { href: "#iletisim", label: "İletişim", key: "iletişim" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[#E5E5E5]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between">
        <a
          href="#top"
          data-testid="logo-link"
          className="flex items-center gap-3"
        >
          <span
            className="inline-block w-2.5 h-2.5 bg-[#CC0000]"
            aria-hidden
          />
          <span className="font-heading font-semibold tracking-tight text-[15px] uppercase">
            Gönül Otomotiv
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              data-testid={`nav-${n.key}`}
              className="text-[13px] font-medium tracking-wide text-[#0A0A0A] link-sweep"
            >
              {n.label}
            </a>
          ))}
          <a
            href="tel:+902125550101"
            data-testid="nav-call-cta"
            className="group inline-flex items-center gap-2 bg-[#0A0A0A] text-white px-5 py-3 text-[12px] font-medium tracking-[0.15em] uppercase hover:bg-[#CC0000] transition-colors duration-500"
          >
            <span>Hemen Ara</span>
            <span className="w-1.5 h-1.5 bg-white group-hover:bg-white" />
          </a>
        </nav>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E5E5E5]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-white border-t border-[#E5E5E5]"
        >
          <div className="px-6 py-6 flex flex-col gap-5">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                data-testid={`mobile-nav-${n.key}`}
                onClick={() => setOpen(false)}
                className="text-lg font-heading"
              >
                {n.label}
              </a>
            ))}
            <a
              href="tel:+902125550101"
              data-testid="mobile-nav-call"
              className="inline-flex items-center justify-between border-t border-[#E5E5E5] pt-5 text-sm font-medium tracking-widest uppercase"
            >
              <span>Hemen Ara</span>
              <span className="text-[#CC0000]">+90 212 555 01 01</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
