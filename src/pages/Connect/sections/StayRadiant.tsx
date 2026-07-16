"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function StayRadiant() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const elements = contentRef.current?.children;
      if (elements) {
        gsap.fromTo(
          Array.from(elements),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section
      ref={containerRef}
      className="w-full bg-[var(--obsidian)] text-[var(--cream)] py-28 md:py-40 px-6 flex justify-center border-t border-[var(--hairline)]/10"
    >
      <div
        ref={contentRef}
        className="w-full max-w-[820px] text-center flex flex-col items-center"
      >
        {}
        <div className="flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
            The Inner Circle
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />
        </div>

        {}
        <h2
          className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--cream)]"
          style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
        >
          Stay{" "}
          <em className="font-serif italic font-light text-[var(--gold)]">
            radiant
          </em>{" "}
          between visits.
        </h2>

        {}
        <p className="font-sans text-[16px] md:text-[18px] text-[var(--cream)]/80 mt-6 max-w-[560px] leading-[1.65]">
          Seasonal beauty notes, occasional invitations, and the small ideas our
          artisans return to. A few sends a season &mdash; nothing more.
        </p>

        {}
        <div className="mt-12 w-full max-w-[600px]">
          {submitted ? (
            <div className="text-center py-4">
              <p className="text-[var(--gold)] text-sm font-sans">
                Thank you. You have joined the Inner Circle.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-end gap-6 sm:gap-4 w-full text-left"
            >
              <div className="flex-1 flex flex-col gap-2">
                <label
                  htmlFor="newsletter_email"
                  className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--gold)]/80"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="newsletter_email"
                  required
                  placeholder="your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-[hsl(30_10%_40%)] focus:border-[var(--gold)] py-3 px-1 text-[15px] text-[var(--cream)] placeholder-[var(--cream)]/40 focus:outline-none transition-colors duration-200"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto h-auto px-8 py-4 bg-[var(--gold)] text-[var(--porcelain)] text-[11px] font-sans font-medium uppercase tracking-[0.14em] rounded-[0px] hover:bg-[hsl(38_48%_46%)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--cream)] focus:ring-offset-2"
              >
                Join the Circle
              </button>
            </form>
          )}

          <p className="text-[var(--cream)]/60 text-[11px] font-sans mt-4 text-center sm:text-left">
            We keep your details private. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
