import React from "react";

export default function Footer() {
  return (
    <footer className="py-10 brand-gradient text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/90 text-sm">
          © {new Date().getFullYear()} Memorable Moments Productions. All rights reserved.
        </p>
        <a href="#top" className="text-sm hover:opacity-85">Back to top</a>
      </div>
    </footer>
  );
}
