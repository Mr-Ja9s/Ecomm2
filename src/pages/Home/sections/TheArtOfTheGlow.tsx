"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TheArtOfTheGlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = imageRef.current;
      if (!el || prefersReducedMotion) return;

      gsap.to(el, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef, dependencies: [prefersReducedMotion] }
  );

  const staggerVariant = {
    hidden: { opacity: 0, y: 12 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: prefersReducedMotion ? 0 : i * 0.12,
        ease: "easeOut" as const,
      },
    }),
  };

  const headlineVariant = {
    hidden: { opacity: 0, y: 20, scale: 1.02 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        delay: prefersReducedMotion ? 0 : 0.12,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[86vh] md:min-h-[92vh] overflow-hidden py-0 bg-[var(--obsidian)] text-[var(--cream)]"
    >
      {}
      <div
        ref={imageRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] bg-cover bg-center bg-[url(https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1200&auto=format&fit=crop)]"
        aria-hidden="true"
      />

      {}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(25 15% 14% / 0.45) 0%, hsl(25 15% 14% / 0.35) 50%, hsl(25 15% 14% / 0.2) 80%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {}
      <div className="relative z-10 flex min-h-[86vh] md:min-h-[92vh] items-center justify-center px-6 md:px-[clamp(1.5rem,5vw,4rem)]">
        <div className="mx-auto w-full max-w-[720px] flex flex-col items-center text-center">
          {}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={staggerVariant}
            className="flex flex-col items-center"
          >
            <span className="font-sans text-[11px] md:text-[13px] font-medium uppercase tracking-[0.22em] text-[var(--cream)] leading-[1.4]">
              A Boutique Beauty Sanctuary
            </span>
            <span
              className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
              aria-hidden="true"
            />
          </motion.div>

          {}
          <motion.h1
            initial="hidden"
            animate="show"
            variants={headlineVariant}
            className="font-serif mt-6 md:mt-8 font-light leading-[1.02] tracking-[-0.01em]"
            style={{
              fontSize: "clamp(2.75rem, 6.4vw, 6.5rem)",
              color: "var(--porcelain)",
            }}
          >
            The Art of the{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              Glow
            </em>
          </motion.h1>

          {}
          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={staggerVariant}
            className="font-sans mt-6 max-w-[520px] text-[var(--cream)]/90 leading-[1.65]"
            style={{
              fontSize: "clamp(1.0625rem, 1.15vw, 1.1875rem)",
              fontWeight: 400,
            }}
          >
            Personalized hair, skin, body, and nail rituals — attended with
            quietness, taste, and the finest materials.
          </motion.p>

          {}
          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={staggerVariant}
            className="mt-8"
          >
            <Button
              asChild
              className="h-auto px-8 py-4 font-sans text-[11px] font-medium uppercase tracking-[0.14em] rounded-[0px] hover:bg-[hsl(38_48%_46%)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-2"
              style={{
                backgroundColor: "var(--gold)",
                color: "var(--porcelain)",
              }}
            >
              <Link to="/connect#booking">Book a Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
