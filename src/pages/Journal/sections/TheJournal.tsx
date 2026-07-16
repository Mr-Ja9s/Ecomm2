"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const filters = ["All", "Skincare", "Hair", "Wellness", "Studio Life"];

interface TheJournalProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
}

export default function TheJournal({ activeCategory, setActiveCategory }: TheJournalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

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
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 85%",
            },
          }
        );
      }
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-32 md:py-48 px-6 flex justify-center"
    >
      <div
        ref={contentRef}
        className="w-full max-w-[880px] text-center flex flex-col items-center"
      >
        {}
        <div className="flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            The Journal
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />
        </div>

        {}
        <h1
          className="font-serif mt-6 md:mt-8 font-light leading-[1.02] tracking-[-0.01em] mb-8"
          style={{ fontSize: "clamp(2.75rem, 6.4vw, 6.5rem)" }}
        >
          Notes on beauty,{" "}
          <em className="font-serif italic font-light text-[var(--gold)]">
            quietly
          </em>{" "}
          kept.
        </h1>

        {}
        <p className="font-sans text-[16px] md:text-[18px] text-[var(--taupe)] max-w-[620px] leading-[1.65]">
          Skincare science, styling ideas, ingredient thinking, and the small
          rituals we return to — written by our artisans, published as we finish
          them.
        </p>

        {}
        <div
          className="w-full max-w-[120px] h-[1px] bg-[var(--hairline)] mt-14 mb-10"
          aria-hidden="true"
        />

        {}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {filters.map((filter) => {
            const isActive = activeCategory === filter;
            return (
              <button
                key={filter}
                onClick={() => setActiveCategory(filter)}
                className={`px-4 py-2 text-[10px] font-sans font-medium uppercase tracking-[0.22em] rounded-[0px] border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--ink)] ${
                  isActive
                    ? "border-[var(--gold)] text-[var(--gold)] bg-[var(--porcelain)]"
                    : "border-[var(--hairline)] text-[var(--taupe)] hover:border-[var(--gold)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
