import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request a luxury beauty and wellness appointment at AURELIA in Lekki, Lagos. Explore facial, nail and body treatments.",
};

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Hero */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          YOUR MOMENT OF WELLNESS
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          Book an Appointment
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          Your AURELIA experience begins here.
          Choose your preferred treatment and let us take care of the rest.
        </p>
      </section>

      {/* Booking Form */}
      <section className="mx-auto max-w-4xl px-6 pb-24">
        <BookingForm />
      </section>
    </main>
  );
}