"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#anasayfa"
          className="font-heading text-xl tracking-tight"
          style={{ color: scrolled ? "var(--color-primary)" : "#fff" }}
        >
          Suna <span className="text-accent">Pilates</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300"
              style={{ color: scrolled ? "var(--color-primary)" : "rgba(255,255,255,0.85)" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="ml-4 inline-flex items-center px-6 py-2.5 rounded-full bg-accent text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium hover:scale-[1.03] hover:shadow-lg transition-all duration-300"
          >
            İletişim
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center z-50"
          aria-label="Menü"
        >
          <span
            className={`block w-6 h-[1.5px] transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[1px] bg-white"
                : scrolled ? "bg-primary" : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[1.5px] mt-1.5 transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[1px] bg-white"
                : scrolled ? "bg-primary" : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-primary/95 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {menuOpen &&
          links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-link text-white text-2xl font-heading tracking-wide mb-8"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {link.label}
            </a>
          ))}
        {menuOpen && (
          <a
            href="#iletisim"
            onClick={() => setMenuOpen(false)}
            className="mobile-link mt-4 inline-flex items-center px-10 py-4 rounded-full bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium"
            style={{ animationDelay: `${links.length * 100}ms` }}
          >
            İletişim
          </a>
        )}
      </div>
    </header>
  );
}
