"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Zap, ShieldCheck, RefreshCcw } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Edge() {
  const container = useRef<HTMLDivElement>(null);

  const benefits = [
    {
      icon: Zap,
      title: "Rapid Loading",
      copy: "Engineered for speed, our platform ensures your shopping journey is seamless and lag-free.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Retail",
      copy: "Shop with total confidence knowing your data is protected by industry-leading encryption.",
    },
    {
      icon: RefreshCcw,
      title: "Easy Returns",
      copy: "Not quite the perfect fit? Our hassle-free return process makes exchanges simple and fast.",
    },
  ];

  const sealText = "VENDI RETAIL  ·  MODERN STYLE  ·  FAST SHOP  ·  ";

  useGSAP(
    () => {
      gsap.matchMedia().add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          normal: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { reduced: boolean };

          if (!reduced) {
            gsap.from(".std-reveal", {
              y: 24,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: container.current,
                start: "top 82%",
              },
            });

            gsap.to(".std-seal-rotor", {
              rotation: 360,
              duration: 60,
              ease: "none",
              repeat: -1,
              transformOrigin: "50% 50%",
            });
          }
        }
      );
    },
    { scope: container }
  );

  return (
    <section data-section-id="25599"
      id="technological-edge"
      data-nav="light"
      ref={container}
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-340 px-5 md:px-8 lg:px-12">
        {}
        <div className="flex flex-col items-center text-center">
          <span
            className="std-reveal font-sans text-[0.75rem] font-medium uppercase"
            style={{ letterSpacing: "0.22em", color: "var(--primary)" }}
          >
            Our Advantage
          </span>
          <span
            aria-hidden="true"
            className="std-reveal mt-6 block h-px w-8"
            style={{ backgroundColor: "var(--primary)" }}
          />
          <h2
            className="std-reveal font-serif font-light mt-6 text-foreground"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              letterSpacing: "-0.005em",
              lineHeight: 1.05,
            }}
          >
            Built for performance
          </h2>
        </div>

        {}
        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          {}
          <div className="std-reveal md:col-span-4 flex justify-center md:justify-start">
            <div className="relative h-[180px] w-[180px] md:h-[200px] md:w-[200px] flex items-center justify-center">
              <svg
                viewBox="0 0 200 200"
                className="std-seal-rotor absolute inset-0 h-full w-full"
                aria-label="Vendi retail, modern style, fast shop"
                role="img"
              >
                <defs>
                  <path
                    id="std-seal-circle"
                    d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
                  />
                </defs>
                <text
                  fill="var(--foreground)"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                  }}
                >
                  <textPath href="#std-seal-circle" startOffset="0">
                    {sealText + sealText}
                  </textPath>
                </text>
              </svg>
              {}
              <svg
                viewBox="0 0 24 24"
                className="relative h-8 w-8"
                fill="none"
                stroke="var(--primary)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
          </div>

          {}
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <div
                    data-index={i}
                    key={i}
                    className="std-reveal flex flex-col items-center md:items-start text-center md:text-left"
                  >
                    <Icon
                      className="h-8 w-8 text-primary"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                    <h3
                      className="mt-6 font-serif font-normal text-foreground"
                      style={{
                        fontSize: "clamp(1.125rem, 1.4vw, 1.375rem)",
                        lineHeight: 1.25,
                      }}
                    >
                      {b.title}
                    </h3>
                    <p
                      className="mt-3 font-sans"
                      style={{
                        fontSize: "1rem",
                        lineHeight: 1.6,
                        color: "var(--muted-foreground)",
                        maxWidth: "32ch",
                      }}
                    >
                      {b.copy}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}