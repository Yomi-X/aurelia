
import Link from "next/link";
import {
  AURELIA_BUSINESS_EMAIL,
  AURELIA_WHATSAPP_NUMBER,
} from "@/lib/contactInfo";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About AURELIA", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Meet the Team", href: "/team" },
  { label: "Gallery", href: "/gallery" },
];

const reservationLinks = [
  { label: "Book an Appointment", href: "/booking" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const whatsappLink = `https://wa.me/${AURELIA_WHATSAPP_NUMBER.replace(
    /\D/g,
    ""
  )}`;

  return (
    <footer className="bg-plum text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-heading text-3xl tracking-[0.12em]">
                AURELIA
              </span>
            </Link>

            <p className="mt-3 text-[10px] tracking-[0.35em] text-rose-gold">
              BEAUTY, REFINED.
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/65">
              A refined beauty and wellness experience, thoughtfully
              created around the art of self-care.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-heading text-lg text-rose-gold">
              Explore
            </h3>

            <ul className="mt-6 space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-rose-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Reservations */}
          <div>
            <h3 className="font-heading text-lg text-rose-gold">
              Reservations
            </h3>

            <ul className="mt-6 space-y-4">
              {reservationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-rose-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/booking"
              className="mt-8 inline-flex border border-rose-gold/60 px-5 py-3 text-[10px] tracking-[0.2em] text-rose-gold transition-colors duration-300 hover:bg-rose-gold hover:text-plum"
            >
              BOOK YOUR EXPERIENCE
            </Link>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg text-rose-gold">
              Get in Touch
            </h3>

            <div className="mt-6 space-y-5 text-sm text-white/70">
              <div>
                <p className="mb-2 text-xs tracking-widest text-white/40">
                  LOCATION
                </p>
                <p>Lekki, Lagos, Nigeria</p>
              </div>

              <div>
                <p className="mb-2 text-xs tracking-widest text-white/40">
                  WHATSAPP
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-rose-gold"
                >
                  {AURELIA_WHATSAPP_NUMBER}
                </a>
              </div>

              <div>
                <p className="mb-2 text-xs tracking-widest text-white/40">
                  EMAIL
                </p>
                <a
                  href={`mailto:${AURELIA_BUSINESS_EMAIL}`}
                  className="break-all transition-colors hover:text-rose-gold"
                >
                  {AURELIA_BUSINESS_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-white/50">
              © 2026 AURELIA. All rights reserved.
            </p>

            <p className="text-[10px] tracking-[0.25em] text-rose-gold">
              BEAUTY, REFINED.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
