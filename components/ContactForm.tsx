"use client";

import { useState } from "react";
import {
  AURELIA_WHATSAPP_NUMBER,
  AURELIA_BUSINESS_EMAIL,
} from "@/lib/contactInfo";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const createContactMessage = () => {
    return `AURELIA WEBSITE ENQUIRY

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

Thank you!`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = createContactMessage();
    const whatsappUrl = `https://wa.me/${AURELIA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(createContactMessage());

    window.location.href = `mailto:${AURELIA_BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="rounded-[2rem] border border-rose-gold/20 bg-white p-8 shadow-sm md:p-10">
      <h2 className="font-heading text-3xl text-plum">
        Send us a message
      </h2>

      <p className="mt-3 text-sm leading-7 text-foreground/70">
        Fill in the details below and let us know how we can help.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-plum">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-plum">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
          />
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm text-plum">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={handleChange}
            placeholder="What is this about?"
            className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm text-plum">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message here..."
            className="w-full rounded-3xl border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
          />
        </div>

        <div className="space-y-4">
          <button
            type="submit"
            className="w-full rounded-full bg-plum px-8 py-4 text-xs tracking-[0.2em] text-white transition-colors duration-300 hover:bg-rose-gold"
          >
            SEND VIA WHATSAPP
          </button>

          <button
            type="button"
            onClick={handleEmail}
            className="w-full rounded-full border border-plum px-8 py-4 text-xs tracking-[0.2em] text-plum transition-colors duration-300 hover:bg-plum hover:text-white"
          >
            SEND VIA EMAIL
          </button>
        </div>

        <p className="text-center text-xs leading-6 text-foreground/50">
          Your message will open in your selected messaging or email application.
        </p>
      </form>
    </div>
  );
}
