import React from "react";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 brand-gradient opacity-90" />
      <svg className="absolute -bottom-8 left-0 right-0 w-full" viewBox="0 0 1440 120" fill="none">
        <path fill="#fff" d="M0 24l48 8c48 8 144 24 240 20s192-36 288-28 192 56 288 64 192-20 288-40 192-28 240-32l48-4v108H0V24z"/>
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 md:pt-28 pb-24 text-white">
        <div className="max-w-3xl">
          <p className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/15 ring-1 ring-white/30">
            Virtual Assistant • Social Media • Creative Services
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">
            Memorable Moments Productions
          </h1>
          <p className="mt-4 text-lg/7 text-white/90">
            We help small businesses shine online through <b>Social Media Management</b>, <b>Photography</b>, and
            <b> Marketing Support</b>. From calendars and captions to flyers and photos—we make it consistent and easy.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center rounded-full px-6 py-3 font-semibold bg-white text-slate-900 hover:opacity-90 shadow-lg ring-brand">
              Start a Project
            </a>
            <a href="#about" className="inline-flex items-center rounded-full px-6 py-3 font-semibold border border-white/40 hover:bg-white/10">
              Learn About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
