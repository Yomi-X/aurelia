
import Image from "next/image";
import { servicesData } from "@/lib/servicesData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore AURELIA's luxury facial, nail and body wellness treatments in Lekki, Lagos.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Page Hero */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          THE AURELIA EXPERIENCE
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          Our Services
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          Discover thoughtfully curated beauty and wellness treatments,
          delivered with exceptional care and attention to detail.
        </p>
      </section>

      {/* Service Categories */}
      <section className="mx-auto max-w-7xl space-y-24 px-6 pb-24 md:px-8">

        {servicesData.map((service) => (
          <div
            key={service.number}
            className="border-b border-rose-gold/20 pb-16 last:border-b-0"
          >

            {/* Category Information and Image */}
            <div className="mb-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">

              <div>
                <p className="mb-5 inline-flex rounded-full border border-rose-gold/30 bg-white px-5 py-2 text-[10px] tracking-[0.25em] text-plum">
                  {service.number} / AURELIA COLLECTION
                </p>

                <h2 className="font-heading text-4xl text-plum md:text-6xl">
                  {service.category}
                </h2>

                <p className="mt-6 max-w-md text-base leading-8 text-foreground/70">
                  {service.description}
                </p>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image
                  src={service.image}
                  alt={service.category}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

            </div>

            {/* Treatment Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

              {service.treatments.map((treatment) => (
                <div
                  key={treatment.name}
                  className="rounded-3xl border border-rose-gold/20 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="font-heading text-2xl text-plum">
                    {treatment.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-foreground/70">
                    {treatment.description}
                  </p>

                  <p className="mt-6 text-sm font-medium text-rose-gold">
                    {treatment.price}
                  </p>

                  <a
                    href="/booking"
                    className="mt-6 inline-block rounded-full bg-plum px-6 py-3 text-xs tracking-widest text-white transition-colors duration-300 hover:bg-rose-gold"
                  >
                    BOOK TREATMENT
                  </a>
                </div>
              ))}

            </div>
          </div>
        ))}

      </section>
    </main>
  );
}
