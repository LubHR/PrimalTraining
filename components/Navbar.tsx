"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ReserveButton from "./ReserveButton";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "HOME", href: "/#home" },
    { name: "ABOUT", href: "/about" },
    { name: "CLASSES", href: "/classes" },
    { name: "COMMUNITY", href: "/community" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") || href.startsWith("#")) {
      const targetHash = href.startsWith("/#") ? href.substring(1) : href; // Get hash e.g. "#about"
      
      // Smooth scroll if we are on the homepage
      if (typeof window !== "undefined" && window.location.pathname === "/") {
        const element = document.querySelector(targetHash);
        if (element) {
          e.preventDefault();
          setIsOpen(false);
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white brutalist-border-b bg-opacity-95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-full items-center justify-between px-6 py-4 md:px-12">
        {/* Logo Section */}
        <Link
          href="/"
          onClick={(e) => {
            if (typeof window !== "undefined" && window.location.pathname === "/") {
              e.preventDefault();
              const element = document.querySelector("#home");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }
          }}
          className="flex items-center gap-2 md:gap-3 group"
        >
          <div className="flex items-center text-black">
            <svg viewBox="0 0 70 40" className="h-7 w-auto md:h-9" fill="currentColor">
              {/* Three overlapping ellipses forming the custom Primal logo */}
              <ellipse cx="14" cy="20" rx="9" ry="15" />
              <ellipse cx="29" cy="20" rx="12" ry="18" />
              <ellipse cx="47" cy="20" rx="15" ry="20" />
            </svg>
          </div>
          <span className="font-heading text-lg font-black tracking-tight md:text-xl transition-transform group-hover:scale-[1.02]">
            PrimalTraining
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScroll(e, link.href)}
              className="font-heading text-sm font-semibold tracking-wider text-black transition-colors hover:text-brand-blue"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Reserve Spot Button (Desktop) */}
        <div className="hidden md:block">
          <ReserveButton
            href="/book"
            className="inline-block rounded-md bg-brand-blue px-6 py-2.5 font-heading text-xs font-bold tracking-widest text-black brutalist-border hover:bg-brand-hover transition-colors cursor-pointer"
          >
            RESERVE YOUR SPOT
          </ReserveButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="block text-black focus:outline-none md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-white brutalist-border-t md:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="font-heading text-base font-bold tracking-widest text-black transition-colors hover:text-brand-blue"
                >
                  {link.name}
                </a>
              ))}
              <ReserveButton
                href="/book"
                onClick={() => setIsOpen(false)}
                className="mt-2 block w-full rounded-md bg-brand-blue py-3 text-center font-heading text-sm font-bold tracking-widest text-black brutalist-border hover:bg-brand-hover transition-colors cursor-pointer"
              >
                RESERVE YOUR SPOT
              </ReserveButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
