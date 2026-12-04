import Image from "next/image";
import { teamData } from "@/lib/teamData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet Our Team",
  description:
    "Meet the beauty and wellness professionals behind AURELIA's exceptional studio experience in Lekki, Lagos.",
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Page Hero */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          THE PEOPLE BEHIND AURELIA
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          Meet Our Team
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          A thoughtful team of beauty and wellness professionals,
          dedicated to making every AURELIA experience exceptional.
        </p>
      </section>

      {/* Team Members */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">

          {teamData.map((member) => (
            <div key={member.name} className="group">

              {/* Team Portrait */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-white">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Team Information */}
              <div className="mt-7 text-center">
                <h2 className="font-heading text-3xl text-plum">
                  {member.name}
                </h2>

                <p className="mt-2 text-xs tracking-[0.2em] text-rose-gold">
                  {member.role.toUpperCase()}
                </p>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-foreground/70">
                  {member.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </section>

    </main>
  );
}
