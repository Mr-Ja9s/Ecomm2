"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Performance() {
  const container = useRef<HTMLDivElement>(null);

  const stats = [
    {
      kicker: "SPEED",
      value: "0.2s",
      isNumeric: true,
      description: "Lightning-fast page loads for seamless browsing.",
    },
    {
      kicker: "UPTIME",
      value: "99.9%",
      isNumeric: true,
      description: "Reliable access during peak shopping traffic.",
    },
    {
      kicker: "FLOW",
      value: "Fluid",
      isNumeric: false,
      description: "Animated transitions for a premium experience.",
    },
    {
      kicker: "SCALE",
      value: "Global",
      isNumeric: false,
      description: "Optimized infrastructure for worldwide reach.",
    },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          normal: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduced } = context.conditions as { reduced: boolean };

          if (reduced) {
            gsap.set(
              [".sc-kicker", ".sc-hairline", ".sc-headline", ".sc-sub", ".sc-cell", ".sc-seal", ".sc-cta"],
              { opacity: 1, y: 0, width: "auto" }
            );
            return;
          }

          const headerTl = gsap.timeline({
            scrollTrigger: {
              trigger: container.current,
              start: "top 85%",
            },
            defaults: { ease: "power3.out" },
          });

          headerTl
            .from(".sc-kicker", { opacity: 0, y: 16, duration: 0.7 })
            .from(".sc-hairline", { width: 0, duration: 0.6 }, "-=0.35")
            .from(".sc-headline", { opacity: 0, y: 16, duration: 0.9 }, "-=0.35")
            .from(".sc-sub", { opacity: 0, y: 16, duration: 0.8 }, "-=0.55");

          gsap.from(".sc-cell", {
            opacity: 0,
            y: 16,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".sc-grid",
              start: "top 85%",
            },
          });

          gsap.from(".sc-seal", {
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".sc-grid",
              start: "top 80%",
            },
          });

          gsap.from(".sc-cta", {
            opacity: 0,
            y: 12,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".sc-cta",
              start: "top 92%",
            },
          });
        }
      );
    },
    { scope: container }
  );

  return (
    <section data-section-id="25617"
      id="performance-metrics"
      className="bg-background text-foreground"
    >
      <div
        ref={container}
        className="relative py-32 md:py-44 px-5 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-300">
          {}
          <div className="flex flex-col items-center text-center">
            <span className="sc-kicker font-sans text-[12px] md:text-[13px] font-medium tracking-[0.22em] uppercase text-muted-foreground">
              Engineered for Speed
            </span>
            <span
              className="sc-hairline mt-5 block h-px bg-primary"
              style={{ width: "40px" }}
              aria-hidden="true"
            />
            <h2
              className="sc-headline mt-8 font-serif font-light leading-[1.08] tracking-tight text-foreground max-w-[780px]"
              style={{ fontSize: "clamp(2.5rem, 5.2vw, 5rem)" }}
            >
              Performance, *refined*
            </h2>
            <p
              className="sc-sub mt-8 font-sans font-normal leading-[1.65] text-muted-foreground max-w-[620px]"
              style={{ fontSize: "clamp(1.0625rem, 1.15vw, 1.25rem)" }}
            >
              VENDI delivers a seamless shopping journey through optimized code, 
              rapid response times, and fluid animations that ensure your focus 
              remains on the collection.
            </p>
          </div>

          {}
          <div className="relative mt-24 md:mt-28">
            <div className="sc-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 lg:gap-x-10">
              {stats.map((stat, i) => (
                <div
                  key={stat.kicker}
                  data-index={i}
                  className={`sc-cell relative flex flex-col items-center text-center px-4 ${
                    i > 0 ? "lg:border-l lg:border-border" : ""
                  }`}
                >
                  <span className="font-sans text-[12px] font-medium tracking-[0.22em] uppercase text-muted-foreground">
                    {stat.kicker}
                  </span>
                  <span
                    className="mt-6 font-serif font-light text-primary leading-none"
                    style={{ fontSize: "clamp(3.5rem, 6vw, 5.5rem)" }}
                  >
                    {stat.value}
                  </span>
                  <p
                    className="mt-6 font-sans font-normal text-foreground leading-[1.6] max-w-[240px]"
                    style={{ fontSize: "clamp(1rem, 1vw, 1.0625rem)" }}
                  >
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {}
            <div className="sc-seal mt-16 flex justify-center lg:mt-0 lg:absolute lg:right-[-30px] lg:top-[-90px] lg:justify-end">
              <div
                className="relative"
                style={{ width: "140px", height: "140px" }}
              >
                <svg
                  viewBox="0 0 140 140"
                  width="140"
                  height="140"
                  className="sc-seal-svg motion-safe:animate-[spin_60s_linear_infinite]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="seal-circle"
                      d="M70,70 m-56,0 a56,56 0 1,1 112,0 a56,56 0 1,1 -112,0"
                    />
                  </defs>
                  <text
                    fill="var(--primary)"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                    }}
                  >
                    <textPath href="#seal-circle" startOffset="0">
                      VENDI  ·  SPEED  ·  STYLE  ·  VENDI  ·  SPEED  ·  STYLE  ·  
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {}
          <div className="sc-cta mt-24 flex justify-center">
            <Link
              to="/ShopPage"
              className="group inline-flex items-center font-sans text-[13px] font-medium tracking-[0.08em] uppercase text-foreground"
            >
              <span className="relative pb-1.5 border-b border-foreground transition-all duration-200 group-hover:border-b-[1.5px] group-hover:border-primary">
                Explore the collection
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}