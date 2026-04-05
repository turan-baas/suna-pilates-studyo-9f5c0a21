"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Mat Pilates",
    description:
      "Geleneksel mat pilates dersleriyle bedeninizi güçlendirin. Öz kaslarınızı hedef alan, esnekliğinizi artıran ve duruşunuzu düzelten kapsamlı seanslar.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    title: "Reformer Pilates",
    description:
      "Profesyonel reformer aletleriyle derinlemesine kas çalışması. Kontrollü hareketlerle bedeninizi şekillendirin, kaslarınızı uzatın ve gücünüzü artırın.",
    image: "https://images.unsplash.com/photo-1621534463956-8ccee41ecd3b?w=800&q=80",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    title: "Özel Ders",
    description:
      "Birebir eğitmenle çalışarak tamamen size özel hazırlanmış programlarla hedeflerinize ulaşın. Sakatlanma sonrası rehabilitasyon ve kişisel gelişim için ideal.",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
];

export default function Services() {
  useScrollReveal();

  return (
    <section id="hizmetler" className="py-28 lg:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
            Hizmetler
          </p>
          <h2
            className="font-heading font-semibold text-primary"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Neler Sunuyoruz
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} group relative rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl`}
              style={{ minHeight: "420px" }}
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              {/* Dark overlay — darker on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 transition-opacity duration-500 group-hover:from-black/90 group-hover:via-black/50" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-10">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm text-white flex items-center justify-center mb-5 border border-white/20 group-hover:bg-accent group-hover:border-accent transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/80 leading-relaxed text-[0.95rem]">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 reveal">
          <p className="text-text-muted mb-6">
            Size en uygun programı birlikte belirleyelim.
          </p>
          <a
            href="#iletisim"
            className="inline-flex items-center px-10 py-4 rounded-full bg-primary text-white text-sm uppercase tracking-[0.15em] font-medium hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
          >
            Randevu Alın
          </a>
        </div>
      </div>
    </section>
  );
}
