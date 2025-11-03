import React from "react";

function Card({ title, price, suffix, note, features, highlight }) {
  return (
    <div className={`rounded-2xl bg-white p-6 ${highlight ? "border-2 border-[var(--mmp-gold)] shadow-lg" : "border border-slate-200"}`}>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-slate-600 text-sm mb-4">{note}</p>
      <div className="text-3xl font-extrabold mb-4">
        {price}<span className="text-base font-medium text-slate-500">{suffix}</span>
      </div>
      <ul className="text-sm space-y-2 mb-6">
        {features.map((f, i) => <li key={i}>• {f}</li>)}
      </ul>
      <a href="#contact" className="block text-center rounded-xl px-4 py-2 gold-bg text-white font-semibold">Choose</a>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sand-bg">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="tracking-wide text-sm font-semibold gold-text">Simple packages</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold" style={{ color: "var(--mmp-ink)" }}>Packages</h2>
          <p className="mt-3 text-slate-700 max-w-2xl mx-auto">Pick a starting point—custom bundles available.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card title="Starter Social" price="$399" suffix="/mo" note="Great for new brands."
            features={["8 posts/mo + captions", "1hr engagement/wk", "Basic analytics"]} />
          <Card title="Growth Bundle" price="$799" suffix="/mo" highlight
            note="Best value."
            features={["16 posts/mo + reels", "2hr engagement/wk", "Monthly photo session", "Analytics & strategy call"]} />
          <Card title="Photo Day" price="$349" suffix="/session" note="One-time session."
            features={["Up to 2 hours", "Shot list & direction", "25 edited photos"]} />
        </div>
      </div>
    </section>
  );
}
