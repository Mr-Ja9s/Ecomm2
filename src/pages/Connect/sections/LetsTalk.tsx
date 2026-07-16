"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function LetsTalk() {
  const prefersReducedMotion = useReducedMotion();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.consent) {
      setFormSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        message: "",
        consent: false,
      });
      setTimeout(() => setFormSubmitted(false), 6000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      consent: e.target.checked,
    }));
  };

  const formAnimation = {
    hidden: { opacity: 0, y: 12 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : i * 0.06,
        ease: "easeOut",
      },
    }),
  } as any;

  return (
    <section id="booking" className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-24 md:py-40 px-6 flex justify-center scroll-mt-24">
      <div className="w-full max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {}
          <div className="col-span-1 lg:col-span-5 lg:sticky lg:top-32 h-fit flex flex-col items-start text-left">
            <div className="flex flex-col items-start">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                Let Us Listen
              </span>
              <span
                className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
                aria-hidden="true"
              />
            </div>

            <h2
              className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em]"
              style={{ fontSize: "clamp(2.75rem, 5.5vw, 5.5rem)" }}
            >
              Begin{" "}
              <em className="font-serif italic font-light text-[var(--gold)]">
                here
              </em>
              .
            </h2>

            <p className="font-sans text-[16px] md:text-[18px] text-[var(--ink)] mt-6 leading-relaxed max-w-[420px]">
              Tell us a little about what you are hoping for. We reply personally
              within a business day.
            </p>

            {}
            <div className="w-full border-t border-[var(--hairline)] pt-8 mt-8 flex flex-col gap-6">
              <div>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)] block mb-1">
                  The Studio
                </span>
                <address className="not-italic font-sans text-[15px] text-[var(--ink)] underline underline-offset-4">
                  118 Perry Street, No. 4 / New York, NY 10014
                </address>
              </div>

              <div>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)] block mb-1">
                  Hours
                </span>
                <div className="font-sans text-[15px] text-[var(--ink)]">
                  Tuesday-Saturday 10am-7pm
                </div>
              </div>

              <div>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)] block mb-1">
                  Direct
                </span>
                <div className="font-sans text-[15px] text-[var(--ink)] flex flex-col gap-0.5">
                  <a href="tel:2125550140" className="underline underline-offset-4 hover:text-[var(--gold)] transition-colors">(212) 555-0140</a>
                  <a href="mailto:hello@radiantglow.com" className="underline underline-offset-4 hover:text-[var(--gold)] transition-colors">hello@radiantglow.com</a>
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="col-span-1 lg:col-span-7 bg-[var(--greige)] p-8 md:p-16 text-left">
            {formSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <span className="text-[var(--gold)] font-serif text-[48px] mb-4">*</span>
                <h3 className="font-serif text-[28px] font-light text-[var(--ink)] mb-4">
                  Inquiry Received
                </h3>
                <p className="font-sans text-[15px] text-[var(--taupe)] leading-relaxed max-w-[360px]">
                  Thank you for sharing your intentions with us. An artisan will
                  review your inquiry and respond personally within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {}
                <motion.div custom={0} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
                  />
                </motion.div>

                {}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div custom={1} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
                    />
                  </motion.div>

                  <motion.div custom={2} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                    <label htmlFor="phone" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200"
                    />
                  </motion.div>
                </div>

                {}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <motion.div custom={3} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                    <label htmlFor="service" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                      Interested Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200 cursor-pointer appearance-none"
                    >
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="">Select a service</option>
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="hair">Hair Rituals</option>
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="skin">Skin Rituals</option>
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="body">Body Rituals</option>
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="nails">Nail Rituals</option>
                      <option className="text-[var(--ink)] bg-[var(--porcelain)]" value="consultation">Private Consultation</option>
                    </select>
                  </motion.div>

                  <motion.div custom={4} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                    <label htmlFor="date" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200 cursor-pointer"
                    />
                  </motion.div>
                </div>

                {}
                <motion.div custom={5} initial="hidden" animate="show" variants={formAnimation} className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] focus:outline-none focus:border-[var(--gold)] transition-colors duration-200 resize-none"
                    placeholder="Tell us about what you are hoping for..."
                  />
                </motion.div>

                {}
                <motion.div custom={6} initial="hidden" animate="show" variants={formAnimation} className="flex items-start gap-3 mt-2">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    checked={formData.consent}
                    onChange={handleCheckboxChange}
                    className="mt-1 h-3.5 w-3.5 border border-[var(--hairline)] rounded-[0px] text-[var(--gold)] focus:ring-[var(--gold)] cursor-pointer"
                  />
                  <label htmlFor="consent" className="font-sans text-[12px] text-[var(--taupe)] leading-relaxed select-none cursor-pointer">
                    I consent to receiving personal responses regarding my inquiry. My details will remain private.
                  </label>
                </motion.div>

                {}
                <motion.div custom={7} initial="hidden" animate="show" variants={formAnimation} className="mt-4 flex justify-end">
                  <Button
                    type="submit"
                    className="w-full sm:w-auto h-auto px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.14em] rounded-[0px] hover:bg-[hsl(38_48%_46%)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-3"
                    style={{
                      backgroundColor: "var(--gold)",
                      color: "var(--porcelain)",
                    }}
                  >
                    Send Inquiry
                  </Button>
                </motion.div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
