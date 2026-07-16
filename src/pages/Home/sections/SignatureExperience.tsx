"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function SignatureExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const img = imageContainerRef.current?.querySelector("img");
      if (img) {
        gsap.to(img, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const contentElements = contentRef.current?.children;
      if (contentElements) {
        gsap.fromTo(
          Array.from(contentElements),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: contentRef.current,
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
      className="relative w-full min-h-[80vh] bg-[var(--obsidian)] text-[var(--cream)] overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[80vh] items-stretch">
        {}
        <div className="col-span-1 md:col-span-6 flex items-center justify-center bg-[var(--obsidian)]">
          <div
            ref={contentRef}
            className="w-full max-w-[560px] px-8 py-20 md:py-24 md:px-20 flex flex-col items-start text-left"
          >
            <div className="flex flex-col items-start">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
                The Signature Experience
              </span>
              <span
                className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
                aria-hidden="true"
              />
            </div>

            <h2
              className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--cream)]"
              style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
            >
              Where{" "}
              <em className="font-serif italic font-light text-[var(--gold)]">
                timeless
              </em>{" "}
              elegance meets modern comfort.
            </h2>

            <p className="font-sans text-[16px] md:text-[18px] text-[var(--cream)]/85 mt-6 leading-[1.65] max-w-[440px]">
              Every appointment begins with a private consultation and a warm
              ceramic cup — because good work is done in quiet rooms with
              attentive hands.
            </p>

            <div className="mt-8">
              <Link
                to="/sanctuary"
                className="inline-flex items-center justify-center px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.14em] border border-[var(--cream)] hover:bg-[var(--cream)] hover:text-[var(--obsidian)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] transition-all duration-300"
              >
                Discover The Studio
              </Link>
            </div>
          </div>
        </div>

        {}
        <div className="col-span-1 md:col-span-6 relative aspect-[4/5] md:aspect-auto overflow-hidden bg-[var(--obsidian)]">
          <div ref={imageContainerRef} className="absolute inset-0 w-full h-[120%] -top-[10%]">
            <img
              src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=800&auto=format&fit=crop"
              alt="Folded towels and amber apothecary bottles arranged on a dark warm surface"
              className="w-full h-full object-cover"
            />
          </div>
          {}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[var(--obsidian)] via-transparent to-transparent opacity-60 pointer-events-none"
            aria-hidden="true"
          />

          {}
          <div
            className="absolute top-6 right-6 md:top-12 md:right-12 z-20 pointer-events-none select-none"
            style={{ width: "96px", height: "96px" }}
          >
            <div
              className={`w-full h-full rounded-full border border-[var(--gold)]/30 flex items-center justify-center p-1 ${
                prefersReducedMotion ? "" : "animate-spin"
              }`}
              style={{ animationDuration: "60s" }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  id="sealPath1"
                  d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                  fill="none"
                />
                <text fill="var(--gold)" fontSize="7.5" letterSpacing="1.2">
                  <textPath href="#sealPath1" startOffset="0%">
                    RADIANTGLOW • CRAFTED WITH INTENTION •
                  </textPath>
                </text>
              </svg>
            </div>
            {}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[var(--gold)] font-serif text-[10px]">*</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
