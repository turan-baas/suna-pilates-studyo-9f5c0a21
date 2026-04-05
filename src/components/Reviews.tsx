"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Suna Pilates'e başladığımdan beri sırt ağrılarım neredeyse tamamen geçti. Eğitmenler çok ilgili ve her hareketi doğru yapmamıza özen gösteriyorlar.",
    name: "Elif Yılmaz",
  },
  {
    text: "Reformer pilates derslerini çok seviyorum. Stüdyo çok temiz ve ferah, küçük gruplarla çalışmak büyük avantaj. Kendimi her dersten sonra daha enerjik hissediyorum.",
    name: "Merve Aydın",
  },
  {
    text: "Doğum sonrası toparlanma sürecimde büyük destek oldular. Özel derslerle kendi hızımda ilerledim ve sonuçlar gerçekten etkileyici oldu. Herkese tavsiye ederim.",
    name: "Ayşe Demir",
  },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  useScrollReveal();

  return (
    <section id="yorumlar" className="py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 reveal">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
            Yorumlar
          </p>
          <h2
            className="font-heading font-semibold text-primary"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Müşterilerimiz Ne Diyor?
          </h2>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
            >
              {/* Large decorative quote */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-accent opacity-20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>
              <p className="text-text-muted italic leading-relaxed mb-6 text-[0.95rem]">
                &ldquo;{review.text}&rdquo;
              </p>
              <div>
                <Stars />
                <p className="mt-2 font-semibold text-primary text-sm">
                  {review.name}
                </p>
                <p className="text-text-muted text-xs mt-0.5">Google Yorumu</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
