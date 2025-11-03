import React from "react";

function Card({ title, price, suffix, note, features, highlight = false, palette }) {
  const p = palette;
  return (
    <div
      className={[
        "group relative overflow-visible rounded-3xl p-7 text-center",
        "bg-gradient-to-br", p.grad,
        highlight
          ? "border-2 border-[var(--mmp-gold)] shadow-xl scale-[1.03]"
          : "border border-slate-200 shadow-sm",
        "transition-all duration-300 ease-out hover:-translate-y-1 hover:rotate-[0.2deg]",
        "hover:ring-2", p.ring, p.glow
      ].join(" ")}
    >

      {highlight && (
        <div className="absolute -top-5 right-3">
          <span className="inline-block rounded-full px-4 py-1 text-xs sm:text-sm font-bold bg-[var(--mmp-gold)] text-white shadow-md whitespace-nowrap">
            ⭐ Most Popular
          </span>
        </div>
      )}

      <h3 className="text-2xl sm:text-3xl font-extrabold mb-1" style={{ color: "var(--mmp-ink)" }}>
        {title}
      </h3>

      <p className="text-slate-600 text-sm sm:text-base mb-5">{note}</p>

      <div className="mb-6">
        <span className="text-4xl sm:text-5xl font-black" style={{ color: "var(--mmp-ink)" }}>
          {price}
        </span>
        <span className="ml-1 align-super text-sm sm:text-base font-medium text-slate-500">
          {suffix}
        </span>
      </div>

      <ul className="text-sm sm:text-base text-left mx-auto max-w-xs space-y-2 mb-7">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className={`mt-2 inline-block h-2 w-2 rounded-full ${p.tag}`} />
            <span className="text-slate-700">{f}</span>
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={[
          "block w-full rounded-xl px-5 py-3 font-semibold text-base sm:text-lg uppercase tracking-wide shadow-md",
          highlight
            ? "bg-[var(--mmp-gold)] text-white hover:brightness-90"
            : "bg-white text-[var(--mmp-deep)] border border-slate-300 hover:border-[var(--mmp-gold)] hover:text-[var(--mmp-gold)]"
        ].join(" ")}
      >
        Choose Plan
      </a>
    </div>
  );
}

export default function Pricing() {
  const palettes = [
    {
      grad: "from-[var(--mmp-sand)] via-white to-[rgba(15,124,125,0.06)]",
      ring: "ring-[var(--mmp-teal)]",
      tag: "bg-[var(--mmp-teal)]",
      glow: "shadow-[0_20px_60px_-20px_rgba(15,124,125,0.45)]",
    },
    {
      grad: "from-white via-[rgba(184,138,59,0.08)] to-[rgba(184,138,59,0.14)]",
      ring: "ring-[var(--mmp-gold)]",
      tag: "bg-[var(--mmp-gold)]",
      glow: "shadow-[0_25px_80px_-20px_rgba(184,138,59,0.5)]",
    },
    {
      grad: "from-white via-[rgba(10,75,76,0.06)] to-[rgba(10,75,76,0.14)]",
      ring: "ring-[var(--mmp-deep)]",
      tag: "bg-[var(--mmp-deep)]",
      glow: "shadow-[0_20px_60px_-20px_rgba(10,75,76,0.45)]",
    },
  ];

  return (
    <section id="pricing" className="py-20 sand-bg">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: "var(--mmp-ink)" }}>
            Packages
          </h2>
          <p className="mt-3 text-slate-700 text-base sm:text-lg max-w-2xl mx-auto">
            Pick a starting point—custom bundles available.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <Card
            title="Starter Social"
            price="$399"
            suffix="/mo"
            note="Perfect for new brands"
            features={["8 posts/mo + captions", "1hr engagement/wk", "Basic analytics"]}
            palette={palettes[0]}
          />

          <Card
            title="Growth Bundle"
            price="$799"
            suffix="/mo"
            note="Best value"
            features={[
              "16 posts/mo + reels",
              "2hr engagement/wk",
              "Monthly photo session",
              "Analytics & strategy call",
            ]}
            highlight
            palette={palettes[1]}
          />

          <Card
            title="Photo Day"
            price="$349"
            suffix="/session"
            note="One-time session"
            features={["Up to 2 hours", "Shot list & direction", "25 edited photos"]}
            palette={palettes[2]}
          />
        </div>
      </div>
    </section>
  );
}
