import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Branding / Logo grande */}
          <div className="order-2 lg:order-1">
            <div className="rounded-3xl sand-bg p-6 md:p-8 border border-slate-200">
              <div className="flex items-center gap-5">
                <img
                  src="/mmp-logo.png"
                  alt="Memorable Moments Productions"
                  className="h-28 w-28 md:h-36 md:w-36 object-contain flex-shrink-0"
                />
                <div>
                  <h2
                    className="text-3xl md:text-4xl font-extrabold"
                    style={{ color: "var(--mmp-ink)" }}
                  >
                    Memorable Moments <span className="block">Productions</span>
                  </h2>
                  <p className="mt-1 gold-text font-semibold">
                    Virtual Assistant • Social Media Marketing
                  </p>
                </div>
              </div>

              <p className="mt-6 text-slate-700">
                <b>Memorable Moments Productions</b> is a virtual assistant and social
                media marketing agency dedicated to helping businesses shine online.
                We handle the creative heavy lifting—consistent social posts, eye-catching
                flyers, and on-brand photography—so you can stay focused on growth.
              </p>

              <ul className="mt-5 space-y-2 text-slate-700">
                <li>• <b>Social Media Management</b> — calendars, captions, scheduling & engagement</li>
                <li>• <b>Photography</b> — product, lifestyle & events</li>
                <li>• <b>Marketing Support</b> — flyers in Canva, simple landing pages, newsletters</li>
                <li>• <b>Translation</b> — EN/ES for posts and collateral</li>
              </ul>
            </div>
          </div>

          {/* Persona: Rebeca (sin teléfono ni email) */}
          <div className="order-1 lg:order-2">
            <p className="tracking-wide text-sm font-semibold gold-text">About</p>
            <h3
              className="mt-2 text-3xl md:text-4xl font-extrabold"
              style={{ color: "var(--mmp-ink)" }}
            >
              Rebeca Cobian
            </h3>
            <p className="text-slate-600 font-medium">Virtual Assistant</p>

            <p className="mt-4 text-slate-700">
              I partner with entrepreneurs and local brands to plan, create, and publish
              content that looks polished and feels authentic—so your audience connects and converts.
              With a focus on social media, photography, and day-to-day marketing support, I help
              you stay consistent across platforms.
            </p>

            {/* Solo CTA; los datos viven en Contact */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-block rounded-xl px-5 py-3 gold-bg text-white font-semibold"
              >
                Book a Discovery Call
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61574755387926"
                target="_blank"
                rel="noreferrer"
                className="inline-block rounded-xl px-5 py-3 border border-slate-300 font-semibold hover:bg-slate-50"
              >
                Facebook Page
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
