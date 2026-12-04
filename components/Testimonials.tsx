
import { testimonialData } from "@/lib/testimonialData";

export default function Testimonials() {
  return (
    <section className="bg-background px-6 py-24 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.35em] text-rose-gold">
            KIND WORDS
          </p>

          <h2 className="font-heading text-4xl text-plum md:text-5xl">
            Words of Appreciation
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-foreground/70">
            Discover what our guests have to say about their AURELIA experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonialData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="border border-rose-gold/20 bg-white p-8 md:p-10"
            >
              <p className="mb-6 text-lg tracking-[0.2em] text-rose-gold">
                {"★".repeat(testimonial.rating)}
              </p>

              <p className="text-sm leading-8 text-foreground/80">
                "{testimonial.review}"
              </p>

              <div className="mt-8 border-t border-rose-gold/20 pt-6">
                <h3 className="font-heading text-xl text-plum">
                  {testimonial.name}
                </h3>

                <p className="mt-2 text-xs tracking-wider text-rose-gold">
                  {testimonial.treatment}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
