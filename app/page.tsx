import Image from "next/image";
import Services from "../components/Services";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-background">

      {/* Hero Section */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden">

        {/* Background Image */}
        <Image
          src="/images/hero/aurelia-hero.jpg"
          alt="Luxury AURELIA beauty and wellness studio interior"
          fill
          priority
          unoptimized
          className="object-cover"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-8 py-24">

          <p className="mb-6 text-xs font-medium tracking-[0.4em] text-white">
            A LUXURY BEAUTY & WELLNESS STUDIO
          </p>

          <h1 className="max-w-3xl text-5xl font-normal leading-tight tracking-wide text-white md:text-7xl">
            Beauty, refined.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-white/90 md:text-lg">
            Discover a more considered approach to beauty and wellness.
            Experience exceptional treatments in a space designed around you.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/booking"
              className="rounded-full bg-plum px-8 py-4 text-center text-sm tracking-wider text-white transition-colors hover:bg-rose-gold"
            >
              BOOK AN APPOINTMENT
            </a>

            <a
              href="/services"
              className="rounded-full border border-white px-8 py-4 text-center text-sm tracking-wider text-white transition-colors hover:bg-white hover:text-plum"
            >
              EXPLORE SERVICES
            </a>
          </div>

        </div>
      </section>
      <Services />
      <Testimonials />
    </main>
  );
}
