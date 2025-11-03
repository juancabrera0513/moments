import React from "react";

export default function Services() {
  const cards = [
    {
      title: "Social Media Management",
      icon: "📆",
      desc: "Calendars, captions, scheduling, engagement, and analytics.",
      items: [
        "Instagram, Facebook, TikTok",
        "Hashtag research & templates",
        "Stories/Reels ideas",
      ],
    },
    {
      title: "Photography",
      icon: "📸",
      desc: "Lifestyle, product, events, and branding sessions with light retouching.",
      items: ["Shot list planning", "On-site or studio", "Delivery gallery"],
    },
    {
      title: "Marketing Support",
      icon: "🧰",
      desc: "Admin + creative support: flyers in Canva, basic landing pages, newsletters.",
      items: ["Canva collateral", "Email/newsletters", "Lead follow-up"],
    },
    {
      title: "UGC & Product Reviews",
      icon: "🎬",
      desc: "Creator/micro-influencer content to showcase your products authentically.",
      items: [
        "Short-form video & photography",
        "Unboxings & lifestyle reviews",
        "Script & content direction",
      ],
    },
    {
      title: "Translation Services",
      icon: "🔁",
      desc: "Keep your brand consistent in English & Spanish.",
      items: ["Post/caption translation", "Flyers & simple pages", "Bilingual scheduling"],
    },
  ];

  // Paletas por índice (rotan cada 3)
  const palettes = [
    {
      // teal
      grad: "from-[var(--mmp-sand)] via-white to-[rgba(15,124,125,0.06)]",
      ring: "ring-[var(--mmp-teal)]",
      tag: "bg-[var(--mmp-teal)] text-white",
      glow: "shadow-[0_20px_60px_-20px_rgba(15,124,125,0.45)]",
    },
    {
      // gold
      grad: "from-white via-[rgba(184,138,59,0.06)] to-[rgba(184,138,59,0.12)]",
      ring: "ring-[var(--mmp-gold)]",
      tag: "bg-[var(--mmp-gold)] text-white",
      glow: "shadow-[0_20px_60px_-20px_rgba(184,138,59,0.45)]",
    },
    {
      // deep teal
      grad: "from-white via-[rgba(10,75,76,0.06)] to-[rgba(10,75,76,0.12)]",
      ring: "ring-[var(--mmp-deep)]",
      tag: "bg-[var(--mmp-deep)] text-white",
      glow: "shadow-[0_20px_60px_-20px_rgba(10,75,76,0.45)]",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="tracking-wide text-sm font-semibold gold-text">What we do</p>
          <h2
            className="mt-2 text-3xl md:text-4xl font-extrabold"
            style={{ color: "var(--mmp-ink)" }}
          >
            Services
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            From planning to execution so your brand looks and sounds professional every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {cards.map((c, i) => {
            const p = palettes[i % 3];
            return (
              <div
                key={i}
                className={[
                  "group relative overflow-hidden rounded-3xl border border-slate-200 p-6",
                  "bg-gradient-to-br", p.grad,
                  "transition-all duration-300 ease-out",
                  "hover:-translate-y-1 hover:rotate-[0.2deg]",
                  "hover:ring-2", p.ring,
                  p.glow
                ].join(" ")}
              >
                {/* halo decorativo */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-30 blur-2xl"
                  style={{ background: "radial-gradient(closest-side, rgba(255,255,255,.9), transparent)" }}
                />

                {/* encabezado con icono/chip */}
                <div className="flex items-center gap-3 mb-3">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${p.tag} text-lg`}>
                    {c.icon}
                  </span>
                  <h3 className="text-xl font-bold" style={{ color: "var(--mmp-ink)" }}>
                    {c.title}
                  </h3>
                </div>

                <p className="text-slate-700 mb-4">{c.desc}</p>

                <ul className="text-sm space-y-1.5">
                  {c.items.map((x, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className={`mt-1 inline-block h-2 w-2 rounded-full ${p.tag}`} />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA mini */}
                <a
                  href="#contact"
                  className={[
                    "mt-6 inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold",
                    "border border-white/60 bg-white/70 backdrop-blur-sm",
                    "hover:bg-white hover:shadow-md",
                  ].join(" ")}
                >
                  Get a quote →
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
