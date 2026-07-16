"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function BeginYourTransformation() {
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
              start: "top 80%",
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
      className="w-full bg-[var(--blush)] text-[var(--ink)] py-24 md:py-36 px-6 md:px-[clamp(1.5rem,5vw,4rem)] flex justify-center"
    >
      <div
        ref={contentRef}
        className="w-full max-w-[720px] text-center flex flex-col items-center"
      >
        {}
        <div className="flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            Begin Your Transformation
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />
        </div>

        {}
        <h2
          className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--ink)]"
          style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
        >
          Some rituals are best{" "}
          <em className="font-serif italic font-light text-[var(--gold)]">
            shared
          </em>{" "}
          with someone who listens.
        </h2>

        {}
        <p className="font-sans text-[16px] md:text-[18px] text-[var(--taupe)] mt-6 max-w-[520px] leading-[1.65]">
          Book a private consultation and we will design an experience shaped
          entirely to you.
        </p>

        {}
        <div className="mt-10 flex flex-col items-center gap-5 w-full sm:w-auto">
          <Button
            asChild
            className="w-full sm:w-auto h-auto px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.14em] rounded-[0px] hover:bg-[hsl(38_48%_46%)] hover:tracking-[0.16em] transition-all duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-3"
            style={{
              backgroundColor: "var(--gold)",
              color: "var(--porcelain)",
            }}
          >
            <Link to="/connect#booking">Book a Consultation</Link>
          </Button>

          <a
            href="tel:2125550140"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] hover:text-[var(--gold)] relative group py-1 transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
          >
            Or call the studio (212) 555-0140
            <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
          </a>
        </div>
      </div>
    </section>
  );
}
