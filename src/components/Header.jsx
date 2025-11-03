import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white/80 glass border-b border-white/40">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-2 md:py-3 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          {/* LOGO GRANDE EN NAVBAR */}
          <img
            src="/mmp-logo.png"
            alt="Memorable Moments logo"
            className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-contain flex-shrink-0"
            style={{ imageRendering: "auto" }}
          />
          <span
            className="font-black tracking-wide text-xl sm:text-2xl md:text-3xl"
            style={{ color: "var(--mmp-ink)" }}
          >
            Memorable Moments
          </span>
        </a>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#about" className="hover:opacity-80">Home/About</a>
          <a href="#services" className="hover:opacity-80">Services</a>
          <a href="#pricing" className="hover:opacity-80">Packages</a>
          <a href="#contact" className="hover:opacity-80">Contact</a>
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full px-6 py-3 text-white gold-bg shadow-lg hover:opacity-95"
        >
          Get a Quote
        </a>
      </div>
    </header>
  );
}
