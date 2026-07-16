"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  {
    num: "I",
    title: "Arrive and Rest",
    desc: "Step inside and take a breath. We welcome you with a warm ceramic cup of herbal tea to settle your day.",
  },
  {
    num: "II",
    title: "Consult and Design",
    desc: "A quiet, focused conversation. We listen to your hair and skin history to co-create a ritual that feels fully yours.",
  },
  {
    num: "III",
    title: "Ritual and Return",
    desc: "The treatment is executed with slow, deliberate attention. You return to the world with renewed definition and quiet confidence.",
  },
];

export default function ConsultationPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
      });

      tl.fromTo(
        railRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power2.inOut", transformOrigin: "left center" }
      );

      const cards = cardsRef.current?.querySelectorAll(".path-card");
      if (cards) {
        tl.fromTo(
          Array.from(cards),
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "power2.out" },
          "-=0.3"
        );
      }
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[var(--obsidian)] text-[var(--cream)] py-32 md:py-44 px-6 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1200px] flex flex-col items-center">
        {}
        <div className="mx-auto w-full max-w-[720px] text-center mb-20 flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
            The Consultation Path
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />

          <h2
            className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--cream)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            How we{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              begin
            </em>{" "}
            every appointment.
          </h2>
        </div>

        {}
        <div className="relative w-full">
          {}
          <div
            ref={railRef}
            className="absolute hidden md:block h-[1px] bg-[var(--gold)]/30 left-[10%] right-[10%] top-[45px] z-0 transform origin-left"
            aria-hidden="true"
          />
          <div
            className="absolute md:hidden w-[1px] bg-[var(--gold)]/30 top-10 bottom-10 left-1/2 -translate-x-1/2 z-0"
            aria-hidden="true"
          />

          {}
          <div
            ref={cardsRef}
            className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-start"
          >
            {steps.map((step, i) => (
              <div
                key={step.num}
                className="path-card flex flex-col items-center text-center px-4"
              >
                {}
                <div className="relative h-[90px] flex items-center justify-center mb-6">
                  {i === 2 && (
                    <div
                      className="absolute -top-[16px] z-0 pointer-events-none select-none"
                      style={{ width: "72px", height: "72px" }}
                    >
                      <div
                        className={`w-full h-full rounded-full border border-[var(--gold)]/30 flex items-center justify-center p-1 ${
                          prefersReducedMotion ? "" : "animate-spin"
                        }`}
                        style={{ animationDuration: "60s" }}
                      >
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <path
                            id="sealPath2"
                            d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                            fill="none"
                          />
                          <text fill="var(--gold)" fontSize="7" letterSpacing="1.2">
                            <textPath href="#sealPath2" startOffset="0%">
                              RADIANTGLOW • RITUAL AWAITS •
                            </textPath>
                          </text>
                        </svg>
                      </div>
                    </div>
                  )}

                  <span className="font-serif text-[var(--gold)] font-light leading-none z-10" style={{ fontSize: "clamp(3rem, 5vw, 4.5rem)" }}>
                    {step.num}
                  </span>
                </div>

                <span
                  className="block h-[1px] w-10 bg-[var(--gold)] mb-4"
                  aria-hidden="true"
                />

                <h4 className="font-serif text-[18px] md:text-[22px] font-light text-[var(--cream)] mb-3">
                  {step.title}
                </h4>

                <p className="font-sans text-[14px] text-[var(--cream)]/80 leading-relaxed max-w-[280px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
