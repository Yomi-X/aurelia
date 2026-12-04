
import Image from "next/image";

export default function Services() {
  return (
    <section className="bg-background px-8 py-24">

      {/* Section Introduction */}
      <div className="mx-auto mb-16 max-w-7xl text-center">
        <p className="mb-4 text-xs tracking-[0.4em] text-rose-gold">
          THE AURELIA EXPERIENCE
        </p>

        <h2 className="text-4xl text-plum md:text-5xl">
          Discover Our Services
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-foreground/70">
          Thoughtfully curated beauty and wellness experiences,
          designed to help you feel your very best.
        </p>
      </div>

      {/* Service Cards */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-3">

        {/* Skin & Facials */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/services/skin.jpg"
              alt="Luxury skincare and facial treatment"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <h3 className="mt-6 text-2xl text-plum">
            Skin & Facials
          </h3>

          <p className="mt-3 text-sm leading-7 text-foreground/70">
            Personalised skincare experiences and rejuvenating facials.
          </p>

          <a href="/services" className="mt-5 inline-block text-xs tracking-widest text-plum">
            EXPLORE SERVICES →
          </a>
        </div>

        {/* Nails & Beauty */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/services/nails.jpg"
              alt="Elegant nail care and beauty treatment"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <h3 className="mt-6 text-2xl text-plum">
            Nails & Beauty
          </h3>

          <p className="mt-3 text-sm leading-7 text-foreground/70">
            Refined nail care and beauty treatments with thoughtful detail.
          </p>

          <a href="/services" className="mt-5 inline-block text-xs tracking-widest text-plum">
            EXPLORE SERVICES →
          </a>
        </div>

        {/* Body & Wellness */}
        <div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/services/wellness.jpg"
              alt="Peaceful luxury body and wellness treatment"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          <h3 className="mt-6 text-2xl text-plum">
            Body & Wellness
          </h3>

          <p className="mt-3 text-sm leading-7 text-foreground/70">
            Restorative experiences created around relaxation and wellbeing.
          </p>

          <a href="/services" className="mt-5 inline-block text-xs tracking-widest text-plum">
            EXPLORE SERVICES →
          </a>
        </div>

      </div>
    </section>
  );
}
