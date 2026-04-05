"use client";

export default function Hero() {
  return (
    <section
      id="anasayfa"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Background geometric composition */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient mesh */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(196,149,106,0.4) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 60%, rgba(196,149,106,0.25) 0%, transparent 55%), radial-gradient(ellipse 50% 50% at 50% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)",
          }}
        />

        {/* Floating circle 1 */}
        <div
          className="absolute animate-float opacity-20"
          style={{
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            border: "1px solid rgba(196,149,106,0.5)",
            top: "10%",
            right: "5%",
          }}
        />

        {/* Floating circle 2 */}
        <div
          className="absolute animate-float-slow opacity-15"
          style={{
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "rgba(196,149,106,0.08)",
            border: "1px solid rgba(196,149,106,0.2)",
            bottom: "15%",
            left: "8%",
          }}
        />

        {/* Accent line */}
        <div
          className="absolute opacity-20"
          style={{
            width: "1px",
            height: "40%",
            background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)",
            left: "15%",
            top: "20%",
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Diagonal accent shape */}
        <div
          className="absolute animate-float-slow"
          style={{
            width: "120px",
            height: "120px",
            border: "1px solid rgba(196,149,106,0.3)",
            transform: "rotate(45deg)",
            top: "25%",
            left: "60%",
            opacity: 0.15,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Small accent line */}
        <div className="flex justify-center mb-8">
          <div
            className="animate-expand-line h-[1px] bg-accent opacity-60"
            style={{ width: 0 }}
          />
        </div>

        <h1
          className="font-heading font-bold text-white leading-[1.05] animate-fade-in-up"
          style={{
            fontSize: "clamp(2.75rem, 8vw, 5rem)",
            letterSpacing: "-0.04em",
          }}
        >
          Suna Pilates
          <br />
          <span className="text-accent">Stüdyo</span>
        </h1>

        <p
          className="mt-8 text-white/70 font-body text-lg lg:text-xl max-w-xl mx-auto leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.3s", fontWeight: 400 }}
        >
          Bedeninizi ve zihninizi bir araya getiren profesyonel pilates deneyimi.
          Kağıthane&apos;nin kalbinde kendinizi yeniden keşfedin.
        </p>

        <div
          className="mt-12 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#hizmetler"
            className="inline-flex items-center px-10 py-4 rounded-full bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Keşfedin
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: "linear-gradient(to top, var(--color-bg), transparent)",
        }}
      />
    </section>
  );
}
