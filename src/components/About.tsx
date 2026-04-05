"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  useScrollReveal();

  return (
    <section id="hakkimizda" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 3/5 */}
          <div className="lg:col-span-3 reveal">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2
              className="font-heading font-semibold text-primary leading-tight mb-8"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.75rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Hareketin iyileştirici gücüne
              <br className="hidden lg:block" /> inanıyoruz
            </h2>

            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-text-muted">
              <p>
                Suna Pilates Stüdyo, İstanbul&apos;un Kağıthane ilçesinde, Ortabayır
                Mahallesi&apos;nin sakin sokaklarında pilates tutkunlarına kapılarını
                açtı. Amacımız, her yaştan ve her seviyeden insana bedenlerini
                tanıma, güçlendirme ve dengeleme fırsatı sunmak.
              </p>
              <p>
                Stüdyomuzda her ders, kişiye özel bir yaklaşımla tasarlanıyor.
                Küçük gruplarla çalışarak her öğrencimize bireysel ilgi gösteriyor,
                doğru form ve tekniğin temellerini atıyoruz. Pilates yalnızca bir
                egzersiz değil; beden ve zihin arasında kurulan derin bir bağın
                ifadesidir.
              </p>
              <p>
                Meydan Sokağı&apos;ndaki stüdyomuz, şehrin yoğunluğundan bir adım
                uzakta, huzurlu ve ilham verici bir alan olarak tasarlandı. Sizi de
                bu yolculuğa davet ediyoruz.
              </p>
            </div>
          </div>

          {/* Decorative element — 2/5 */}
          <div className="lg:col-span-2 reveal reveal-delay-1">
            <div className="relative flex items-center justify-center">
              {/* Background shapes */}
              <div
                className="absolute w-64 h-64 rounded-full opacity-10"
                style={{ background: "var(--color-accent)" }}
              />
              <div
                className="absolute w-48 h-48 rounded-full border border-accent/20"
                style={{ transform: "translate(30px, -20px)" }}
              />
              <div
                className="absolute w-32 h-32 opacity-5"
                style={{
                  background: "var(--color-accent)",
                  transform: "rotate(45deg) translate(-40px, 30px)",
                }}
              />

              {/* Rating display */}
              <div className="relative z-10 text-center">
                <div className="font-heading font-bold text-primary" style={{ fontSize: "6rem", lineHeight: 1 }}>
                  4.9
                </div>
                <div className="flex justify-center gap-1 mt-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-sm text-text-muted uppercase tracking-[0.1em]">
                  Google Değerlendirme
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
