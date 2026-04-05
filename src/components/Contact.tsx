"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  useScrollReveal();

  return (
    <section id="iletisim" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
            İletişim
          </p>
          <h2
            className="font-heading font-semibold text-primary"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Bize Ulaşın
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — Contact info + form */}
          <div className="reveal">
            {/* Info */}
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <a
                href="tel:+905443034087"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Telefon</p>
                  <p className="font-medium text-primary">+90 544 303 40 87</p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-text-muted">Adres</p>
                  <p className="font-medium text-primary">
                    Ortabayır, Meydan Sk. No:3-B
                    <br />
                    34413 Kağıthane/İstanbul
                  </p>
                </div>
              </div>

              {/* Google Maps link */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Ortabayır+Meydan+Sk+no+3-B+Kağıthane+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-accent text-accent text-sm uppercase tracking-[0.1em] font-medium hover:bg-accent hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Contact form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-primary placeholder:text-text-muted/60 transition-all duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-primary placeholder:text-text-muted/60 transition-all duration-300"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız"
                  className="w-full px-5 py-3.5 bg-white border border-neutral-200 rounded-xl text-primary placeholder:text-text-muted/60 transition-all duration-300 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium hover:scale-[1.01] hover:shadow-lg hover:brightness-110 transition-all duration-300"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="reveal reveal-delay-1">
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-primary border-2 border-accent/20">
              {/* Stylized map background */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(196,149,106,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(196,149,106,0.3) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Map pin illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative inline-block">
                    {/* Pulse ring */}
                    <div className="absolute inset-0 w-20 h-20 rounded-full bg-accent/20 animate-ping" style={{ animationDuration: "2s" }} />
                    <div className="relative w-20 h-20 rounded-full bg-accent/30 flex items-center justify-center">
                      <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary via-primary/90 to-transparent">
                <p className="font-heading text-white text-lg mb-1">
                  Suna Pilates Stüdyo
                </p>
                <p className="text-white/60 text-sm">
                  Ortabayır, Meydan Sk. No:3-B, Kağıthane/İstanbul
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
