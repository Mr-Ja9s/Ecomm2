"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Vendi() {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const el = imageRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(el, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      requestAnimationFrame(refresh);
      if (document.readyState === "complete") refresh();
      else window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh);
    },
    { scope: container }
  );

  const stagger = {
    hidden: { opacity: 0, y: 16 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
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
    <section data-section-id="33569"
      id="the-vendi-premiere"
      ref={container}
      className="relative w-full min-h-[86vh] md:min-h-[92vh] overflow-hidden py-0 bg-background text-foreground"
    >
      {}
      <div
        ref={imageRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] bg-cover bg-center bg-[url(https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_hero_fashion_modern.png)]"
        aria-hidden="true"
      />
      <img
        src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_hero_fashion_modern.png"
        alt="Model wearing Vendi apparel in a minimalist urban setting"
        className="sr-only"
        loading="eager"
      />

      {}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(25 15% 14% / 0.35) 0%, hsl(25 15% 14% / 0.25) 40%, hsl(25 15% 14% / 0.15) 75%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {}
      <div className="relative z-10 flex min-h-[86vh] md:min-h-[92vh] items-center justify-center px-6 md:px-10">
        <div className="mx-auto w-full max-w-[720px] flex flex-col items-center text-center">
          {}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex flex-col items-center"
          >
            <span
              className="font-sans text-[11px] md:text-[13px] font-medium uppercase"
              style={{
                color: "var(--background)",
                letterSpacing: "0.22em",
                lineHeight: 1.4,
              }}
            >
              Modern Apparel Retail
            </span>
            <span
              className="block mt-4 h-px w-10"
              style={{ backgroundColor: "var(--primary)" }}
              aria-hidden="true"
            />
          </motion.div>

          {}
          <motion.h1
            initial="hidden"
            animate="show"
            variants={headlineVariant}
            className="font-serif mt-8 md:mt-10"
            style={{
              color: "var(--background)",
              fontWeight: 300,
              letterSpacing: "-0.01em",
              lineHeight: 1.02,
              fontSize: "clamp(2.75rem, 6.4vw, 6.5rem)",
            }}
          >
            The Vendi{" "}
            <em
              className="font-serif italic"
              style={{ fontWeight: 300, color: "var(--primary)" }}
            >
              Standard
            </em>
          </motion.h1>

          {}
          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={stagger}
            className="font-sans mt-8 max-w-130"
            style={{
              color: "var(--background)",
              opacity: 0.92,
              fontSize: "clamp(1.0625rem, 1.15vw, 1.1875rem)",
              lineHeight: 1.65,
              fontWeight: 400,
            }}
          >
            Cutting-edge fashion delivered with seamless precision. Experience high-quality design and effortless shopping.
          </motion.p>

          {}
          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={stagger}
            className="mt-8"
          >
            <Button
              asChild
              className="h-auto px-8 py-4 font-sans uppercase"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-foreground)",
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.14em",
              }}
            >
              <Link to="/ShopPage">Explore Collection</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}