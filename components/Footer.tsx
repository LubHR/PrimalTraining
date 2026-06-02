"use client";


export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "X", href: "https://x.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Spotify", href: "https://spotify.com" },
  ];

  return (
    <footer className="w-full bg-brand-bg brutalist-border-t">
      {/* Top Part: Huge Logo */}
      <div className="px-6 py-12 md:px-12 md:py-16 brutalist-border-b border-black flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 group">
          <svg viewBox="0 0 70 40" className="h-12 w-auto md:h-16 text-black" fill="currentColor">
            <ellipse cx="14" cy="20" rx="9" ry="15" />
            <ellipse cx="29" cy="20" rx="12" ry="18" />
            <ellipse cx="47" cy="20" rx="15" ry="20" />
          </svg>
          <span className="font-heading text-2xl md:text-4xl font-black tracking-tight text-black transition-transform group-hover:scale-[1.01]">
            PrimalTraining
          </span>
        </div>
      </div>

      {/* Bottom Part: 3 columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 w-full">
        {/* Contact info */}
        <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black flex flex-col justify-start">
          <h4 className="font-heading text-sm font-black tracking-widest text-black mb-4 uppercase">
            CONTACT
          </h4>
          <p className="font-sans text-sm text-zinc-800 mb-2">
            Email:{" "}
            <a href="mailto:hello@figma.com" className="hover:text-brand-blue transition-colors">
              hello@figma.com
            </a>
          </p>
          <p className="font-sans text-sm text-zinc-800">
            Phone:{" "}
            <a href="tel:+12035555555" className="hover:text-brand-blue transition-colors">
              (203) 555-5555
            </a>
          </p>
        </div>

        {/* Opening Hours */}
        <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-black flex flex-col justify-start">
          <h4 className="font-heading text-sm font-black tracking-widest text-black mb-4 uppercase">
            OPENING HOURS
          </h4>
          <div className="font-sans text-sm text-zinc-800 space-y-2">
            <div className="flex justify-between max-w-[200px]">
              <span className="font-semibold">MON – FRI</span>
              <span>5:00 – 23:00</span>
            </div>
            <div className="flex justify-between max-w-[200px]">
              <span className="font-semibold">SATURDAYS</span>
              <span>8:00 – 18:00</span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="p-8 md:p-12 flex flex-col justify-start">
          <h4 className="font-heading text-sm font-black tracking-widest text-black mb-4 uppercase">
            SOCIAL
          </h4>
          <div className="flex flex-col gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading text-sm font-bold text-black underline hover:text-brand-blue hover:translate-x-1 transition-all inline-block w-fit"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="w-full py-6 px-8 brutalist-border-t border-black bg-white flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
        <p>© {currentYear} PrimalTraining. All rights reserved.</p>
        <p>
          Designed based on Figma Mockup. Made with Next.js & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
