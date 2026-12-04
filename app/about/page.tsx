import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, philosophy and luxury beauty experience behind AURELIA in Lekki, Lagos.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Page Hero */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          OUR STORY, OUR PHILOSOPHY
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          About AURELIA
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          A space where beauty meets intention, and every detail
          is designed around your wellbeing.
        </p>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 md:grid-cols-2 md:gap-20 md:px-8">

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <Image
            src="/images/hero/aurelia-hero.jpg"
            alt="The elegant AURELIA beauty and wellness experience"
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
            THE BEGINNING
          </p>

          <h2 className="font-heading text-4xl leading-tight text-plum md:text-5xl">
            A more thoughtful approach to beauty.
          </h2>

          <p className="mt-6 text-base leading-8 text-foreground/70">
            AURELIA was created around a simple idea: beauty should
            feel personal, considered and effortless.
          </p>

          <p className="mt-5 text-base leading-8 text-foreground/70">
            We imagined a welcoming sanctuary where exceptional
            beauty treatments meet genuine care, allowing every
            guest to enjoy a moment dedicated entirely to themselves.
          </p>

          <p className="mt-5 text-base leading-8 text-foreground/70">
            Every part of the AURELIA experience reflects our
            commitment to thoughtful details, refined surroundings
            and meaningful moments of relaxation.
          </p>
        </div>

      </section>

      {/* Our Philosophy */}
      <section className="bg-white px-6 py-24 text-center">

        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          WHAT WE BELIEVE
        </p>

        <h2 className="font-heading text-4xl text-plum md:text-5xl">
          Beauty is an experience.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          We believe in thoughtful treatments, attentive service
          and an atmosphere that invites you to slow down.
          True luxury lives in the details.
        </p>

      </section>

      {/* The AURELIA Difference */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-8">

        <div className="mb-14 text-center">
          <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
            THE AURELIA DIFFERENCE
          </p>

          <h2 className="font-heading text-4xl text-plum md:text-5xl">
            Thoughtfully designed for you.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

          <div className="rounded-3xl border border-rose-gold/20 bg-white p-8 text-center">
            <h3 className="font-heading text-2xl text-plum">
              Personal Care
            </h3>
            <p className="mt-4 text-sm leading-7 text-foreground/70">
              Every experience is approached with attention
              to your individual preferences and comfort.
            </p>
          </div>

          <div className="rounded-3xl border border-rose-gold/20 bg-white p-8 text-center">
            <h3 className="font-heading text-2xl text-plum">
              Refined Luxury
            </h3>
            <p className="mt-4 text-sm leading-7 text-foreground/70">
              Elegant surroundings and thoughtful details
              create an atmosphere of understated luxury.
            </p>
          </div>

          <div className="rounded-3xl border border-rose-gold/20 bg-white p-8 text-center">
            <h3 className="font-heading text-2xl text-plum">
              Exceptional Care
            </h3>
            <p className="mt-4 text-sm leading-7 text-foreground/70">
              We value attentive service and a welcoming
              experience from beginning to end.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
