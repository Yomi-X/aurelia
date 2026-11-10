"use client";

import { useState } from "react";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="w-full border-b border-rose-gold/20 bg-background">
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-5 md:px-8">

        {/* AURELIA Brand */}
        <a
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <Image
            src="/images/brand/aurelia-mark.png"
            alt="AURELIA logo"
            width={55}
            height={55}
            className="h-12 w-12 object-contain"
            priority
          />

          <span className="flex flex-col">
            <span className="font-heading text-2xl tracking-widest text-plum">
              AURELIA
            </span>

            <span className="text-[10px] tracking-[0.3em] text-rose-gold">
              BEAUTY, REFINED.
            </span>
          </span>
        </a>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className="text-3xl text-plum md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
        >
          {isMenuOpen ? "×" : "☰"}
        </button>

        {/* Navigation Links */}
        <nav
          id="main-navigation"
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } w-full flex-col gap-5 pt-6 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pt-0`}
        >
          <a href="/" onClick={closeMenu} className="text-sm text-foreground">
            Home
          </a>

          <a href="/services" onClick={closeMenu} className="text-sm text-foreground">
            Services
          </a>

          <a href="/gallery" onClick={closeMenu} className="text-sm text-foreground">
            Gallery
          </a>

          <a href="/about" onClick={closeMenu} className="text-sm text-foreground">
            About
          </a>

          <a href="/team" onClick={closeMenu} className="text-sm text-foreground">
            Our Team
          </a>

          <a href="/contact" onClick={closeMenu} className="text-sm text-foreground">
            Contact
          </a>

          <a
            href="/booking"
            onClick={closeMenu}
            className="w-fit rounded-full bg-plum px-7 py-3 text-sm text-white transition-colors duration-300 hover:bg-rose-gold"
          >
            Book Now
          </a>
        </nav>

      </div>
    </header>
  );
}
