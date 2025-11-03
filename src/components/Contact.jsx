import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="tracking-wide text-sm font-semibold gold-text">Let's talk</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold" style={{ color: "var(--mmp-ink)" }}>
            Contact
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">Get a custom plan in minutes.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold mb-2">
              Rebeca Cobian <span className="text-slate-500 font-medium">• Virtual Assistant</span>
            </h3>
            <ul className="space-y-2 text-slate-700">
              <li>📞 <a href="tel:+14145348108" className="underline-offset-2 hover:underline">414-534-8108</a></li>
              <li>✉️ <a href="mailto:memorablemomentsrm@gmail.com" className="underline-offset-2 hover:underline">memorablemomentsrm@gmail.com</a></li>
              <li>🪪 Social Media • Photography • Marketing Support • Translation</li>
            </ul>
            <img src="/mmp-logo.png" alt="MMP Logo" className="mt-6 h-16 w-auto" />
            <a
              href="https://www.facebook.com/profile.php?id=61574755387926"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block rounded-xl px-4 py-2 border border-slate-300 font-semibold hover:bg-slate-50"
            >
              Facebook Page
            </a>
          </div>

          <form className="rounded-2xl border border-slate-200 p-6" onSubmit={(e)=>e.preventDefault()}>
            <div className="grid grid-cols-1 gap-4">
              <input className="border rounded-lg px-3 py-2" placeholder="Full name" required />
              <input className="border rounded-lg px-3 py-2" type="email" placeholder="Email" required />
              <input className="border rounded-lg px-3 py-2" placeholder="Phone" />
              <select className="border rounded-lg px-3 py-2">
                <option>Service interest</option>
                <option>Social Media</option>
                <option>Photography</option>
                <option>Marketing Support</option>
                <option>Translation</option>
                <option>UGC / Product Reviews</option>
                <option>Custom bundle</option>
              </select>
              <textarea className="border rounded-lg px-3 py-2" rows="4" placeholder="Tell us about your project"></textarea>
              <button type="submit" className="rounded-xl px-4 py-2 gold-bg text-white font-semibold">Send</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
