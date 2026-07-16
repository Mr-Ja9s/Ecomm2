"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  { label: "Hair", href: "#hair" },
  { label: "Skin", href: "#skin" },
  { label: "Body", href: "#body" },
  { label: "Nails", href: "#nails" },
];

export default function ServiceMenu() {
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
            ease: "power4.out",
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
      className="w-full bg-[var(--greige)] text-[var(--ink)] py-32 md:py-48 px-6 flex justify-center"
    >
      <div
        ref={contentRef}
        className="w-full max-w-[880px] text-center flex flex-col items-center"
      >
        {}
        <div className="flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            The Complete Menu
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
          The{" "}
          <em className="font-serif italic font-light text-[var(--gold)]">
            Rituals
          </em>
          .
        </h1>

        {}
        <p className="font-sans text-[16px] md:text-[18px] text-[var(--taupe)] max-w-[620px] leading-[1.65]">
          Every service begins the same way: a private conversation, a warm cup,
          and time to arrive. What follows is shaped entirely to you.
        </p>

        {}
        <div
          className="w-full max-w-[120px] h-[1px] bg-[var(--hairline)] mt-14 mb-10"
          aria-hidden="true"
        />

        {}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-sans font-medium uppercase tracking-[0.22em]">
          {categories.map((cat, i) => (
            <div key={cat.label} className="flex items-center">
              {i > 0 && (
                <span className="text-[var(--gold)] mr-4" aria-hidden="true">
                  &bull;
                </span>
              )}
              <a
                href={cat.href}
                className="hover:text-[var(--gold)] relative group py-1 transition-colors duration-200"
              >
                {cat.label}
                <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--gold)] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
