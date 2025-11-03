import React from "react";

export default function Services() {
  const cards = [
    {
      title: "Social Media Management",
      desc: "Calendars, captions, scheduling, engagement, and analytics.",
      items: [
        "Instagram, Facebook, TikTok",
        "Hashtag research & templates",
        "Stories/Reels ideas",
      ],
    },
    {
      title: "Photography",
      desc: "Lifestyle, product, events, and branding sessions with light retouching.",
      items: ["Shot list planning", "On-site or studio", "Delivery gallery"],
    },
    {
      title: "Marketing Support",
      desc: "Admin + creative support: flyers in Canva, basic landing pages, newsletters.",
      items: ["Canva collateral", "Email/newsletters", "Lead follow-up"],
    },
    {
      title: "UGC & Product Reviews",
      desc: "Creator/micro-influencer content to showcase your products authentically.",
      items: ["Short-form video & photography", "Unboxings & lifestyle reviews", "Script & content direction"],
    },
    {
      title: "Translation Services",
      desc: "Keep your brand consistent in English & Spanish.",
      items: ["Post/caption translation", "Flyers & simple pages", "Bilingual scheduling"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="tracking-wide text-sm font-semibold gold-text">What we do</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold" style={{ color: "var(--mmp-ink)" }}>
            Services
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            From planning to execution so your brand looks and sounds professional every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-2">{c.title}</h3>
              <p className="text-slate-600 mb-3">{c.desc}</p>
              <ul className="text-sm space-y-1">
                {c.items.map((x, j) => (
                  <li key={j}>• {x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
