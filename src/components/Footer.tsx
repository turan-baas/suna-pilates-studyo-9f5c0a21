export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="font-heading text-xl mb-4">
              Suna <span className="text-accent">Pilates</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Bedeninizi ve zihninizi bir araya getiren profesyonel pilates deneyimi.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] text-white/40 mb-5 font-medium">
              Hızlı Bağlantılar
            </p>
            <ul className="space-y-3">
              {[
                { href: "#anasayfa", label: "Ana Sayfa" },
                { href: "#hakkimizda", label: "Hakkımızda" },
                { href: "#hizmetler", label: "Hizmetler" },
                { href: "#yorumlar", label: "Yorumlar" },
                { href: "#iletisim", label: "İletişim" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] text-white/40 mb-5 font-medium">
              İletişim Bilgileri
            </p>
            <div className="space-y-3 text-white/60 text-sm">
              <a
                href="tel:+905443034087"
                className="block hover:text-accent transition-colors duration-300"
              >
                +90 544 303 40 87
              </a>
              <p>
                Ortabayır, Meydan Sk. No:3-B
                <br />
                34413 Kağıthane/İstanbul
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            &copy; 2026 Suna Pilates Stüdyo. Tüm hakları saklıdır.
          </p>
          <p className="text-white/20 text-xs">
            Kağıthane, İstanbul
          </p>
        </div>
      </div>
    </footer>
  );
}
