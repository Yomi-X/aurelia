import Image from "next/image";
import { galleryData } from "@/lib/galleryData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Gallery",
  description:
    "Explore the AURELIA beauty studio, skincare treatments, nail artistry and wellness spaces through our gallery.",
};

export default function GalleryPage() {
  return (
    <main className="flex-1 bg-background">

      {/* Gallery Hero */}
      <section className="bg-ivory px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.4em] text-rose-gold">
          THE AURELIA EXPERIENCE
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          A World of Beauty
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-foreground/70 md:text-base">
          Step inside AURELIA and discover a world where beauty,
          wellness and thoughtful details come together.
        </p>
      </section>

      {/* Gallery Images */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs tracking-[0.35em] text-rose-gold">
              BEAUTY IN EVERY DETAIL
            </p>

            <h2 className="mt-4 font-heading text-4xl text-plum">
              Our Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {galleryData.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-xs tracking-[0.25em] text-rose-gold">
                    {item.category.toUpperCase()}
                  </p>

                  <h3 className="mt-2 font-heading text-2xl text-plum">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
