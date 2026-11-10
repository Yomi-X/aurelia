"use client";

import { useEffect, useState } from "react";
import {
  AURELIA_WHATSAPP_NUMBER,
  AURELIA_BUSINESS_EMAIL,
} from "@/lib/contactInfo";

export default function BookingForm() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();

    const localDate = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    setToday(localDate);
  }, []);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setBooking({
      ...booking,
      [event.target.name]: event.target.value,
    });
  };

  const createBookingMessage = () => {
    return `AURELIA APPOINTMENT REQUEST

Name: ${booking.name}
Email: ${booking.email}
Phone: ${booking.phone}

Treatment: ${booking.service}
Preferred Date: ${booking.date}
Preferred Time: ${booking.time}

Special Requests: ${booking.notes || "None"}

Please contact me to confirm availability.

Thank you!`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const message = createBookingMessage();
    const whatsappUrl = `https://wa.me/${AURELIA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleEmail = () => {
    const message = createBookingMessage();

    const subject = encodeURIComponent("AURELIA Appointment Request");
    const body = encodeURIComponent(message);

    window.location.href = `mailto:${AURELIA_BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="rounded-[2rem] border border-rose-gold/20 bg-white p-8 shadow-sm md:p-12">
      <div className="mb-10 text-center">
        <p className="mb-4 text-xs tracking-[0.3em] text-rose-gold">
          APPOINTMENT DETAILS
        </p>

        <h2 className="font-heading text-3xl text-plum md:text-4xl">
          Reserve Your Experience
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Personal Details */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-plum">
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              required
              value={booking.name}
              onChange={handleChange}
              placeholder="Your full name"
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
              value={booking.email}
              onChange={handleChange}
              placeholder="Your email address"
              className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="phone" className="mb-2 block text-sm text-plum">
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={booking.phone}
              onChange={handleChange}
              placeholder="+234 ..."
              className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
            />
          </div>
        </div>

        {/* Service Selection */}
        <div>
          <label htmlFor="service" className="mb-2 block text-sm text-plum">
            Choose Your Treatment
          </label>

          <select
            id="service"
            name="service"
            required
            value={booking.service}
            onChange={handleChange}
            className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm text-foreground outline-none transition focus:border-plum"
          >
            <option value="">Select a treatment</option>
            <option value="Signature Facial">Signature Facial</option>
            <option value="Deep Cleansing Facial">Deep Cleansing Facial</option>
            <option value="Hydrating Facial">Hydrating Facial</option>
            <option value="Classic Manicure">Classic Manicure</option>
            <option value="Luxury Pedicure">Luxury Pedicure</option>
            <option value="Gel Nail Treatment">Gel Nail Treatment</option>
            <option value="Relaxation Massage">Relaxation Massage</option>
            <option value="Body Scrub">Body Scrub</option>
            <option value="Luxury Body Treatment">Luxury Body Treatment</option>
          </select>
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="date" className="mb-2 block text-sm text-plum">
              Preferred Date
            </label>

            <input
              id="date"
              name="date"
              type="date"
              required
              min={today}
              value={booking.date}
              onChange={handleChange}
              className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm text-foreground outline-none transition focus:border-plum"
            />
          </div>

          <div>
            <label htmlFor="time" className="mb-2 block text-sm text-plum">
              Preferred Time
            </label>

            <select
              id="time"
              name="time"
              required
              value={booking.time}
              onChange={handleChange}
              className="w-full rounded-full border border-rose-gold/30 bg-background px-5 py-4 text-sm text-foreground outline-none transition focus:border-plum"
            >
              <option value="">Select a time</option>
              <option value="9:00 AM">9:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="1:00 PM">1:00 PM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="3:00 PM">3:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
              <option value="5:00 PM">5:00 PM</option>
              <option value="6:00 PM">6:00 PM</option>
            </select>
          </div>
        </div>

        {/* Additional Notes */}
        <div>
          <label htmlFor="notes" className="mb-2 block text-sm text-plum">
            Special Requests (Optional)
          </label>

          <textarea
            id="notes"
            name="notes"
            rows={5}
            value={booking.notes}
            onChange={handleChange}
            placeholder="Tell us anything you'd like us to know..."
            className="w-full rounded-3xl border border-rose-gold/30 bg-background px-5 py-4 text-sm outline-none transition focus:border-plum"
          />
        </div>

        {/* Submit Buttons */}
        <div className="space-y-4">
          <button
            type="submit"
            className="w-full rounded-full bg-plum px-8 py-5 text-xs tracking-[0.2em] text-white transition-colors duration-300 hover:bg-rose-gold"
          >
            SEND REQUEST VIA WHATSAPP
          </button>

          <button
            type="button"
            onClick={handleEmail}
            className="w-full rounded-full border border-plum px-8 py-5 text-xs tracking-[0.2em] text-plum transition-colors duration-300 hover:bg-plum hover:text-white"
          >
            SEND REQUEST VIA EMAIL
          </button>
        </div>

        <p className="text-center text-xs leading-6 text-foreground/50">
          Submitting this form is a request, not a confirmed appointment.
        </p>
      </form>
    </div>
  );
}
