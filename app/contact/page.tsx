
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import {
  AURELIA_WHATSAPP_NUMBER,
  AURELIA_BUSINESS_EMAIL,
} from "@/lib/contactInfo";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AURELIA for enquiries about our luxury beauty and wellness services in Lekki, Lagos.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Page Hero */}
      <section className="px-6 py-24 text-center md:py-32">
        <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
          WE WOULD LOVE TO HEAR FROM YOU
        </p>

        <h1 className="font-heading text-5xl text-plum md:text-7xl">
          Get in Touch
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-foreground/70">
          Whether you have a question or need assistance,
          our team is always happy to help.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 pb-24 md:grid-cols-2 md:px-8">
        {/* Contact Information */}
        <div>
          <p className="mb-5 text-xs tracking-[0.3em] text-rose-gold">
            CONTACT INFORMATION
          </p>

          <h2 className="font-heading text-4xl text-plum md:text-5xl">
            Let's start a conversation.
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-foreground/70">
            We welcome your enquiries and look forward to helping
            you plan your AURELIA experience.
          </p>

          <div className="mt-12 space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-rose-gold">
                ADDRESS
              </p>
              <p className="mt-2 text-base text-foreground">
                Lekki, Lagos, Nigeria
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-rose-gold">
                PHONE
              </p>
              <a
                href={`tel:+${AURELIA_WHATSAPP_NUMBER}`}
                className="mt-2 inline-block text-base text-foreground transition-colors hover:text-rose-gold"
              >
                {AURELIA_WHATSAPP_NUMBER}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-rose-gold">
                EMAIL
              </p>
              <a
                href={`mailto:${AURELIA_BUSINESS_EMAIL}`}
                className="mt-2 inline-block text-base text-foreground transition-colors hover:text-rose-gold"
              >
                {AURELIA_BUSINESS_EMAIL}
              </a>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-rose-gold">
                OPENING HOURS
              </p>
              <p className="mt-2 text-base leading-8 text-foreground">
                Monday – Saturday: 9:00 AM – 7:00 PM
                <br />
                Sunday: 12:00 PM – 5:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </section>
    </main>
  );
}
