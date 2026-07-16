"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function OurPhilosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      if (imageRef.current) {
        gsap.to(imageRef.current, {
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

      const children = contentRef.current?.children;
      if (children) {
        gsap.fromTo(
          Array.from(children),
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
      className="relative w-full min-h-[86vh] bg-[var(--porcelain)] text-[var(--ink)] overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[86vh] items-stretch">
        {}
        <div className="col-span-1 md:col-span-5 relative aspect-[4/5] md:aspect-auto overflow-hidden bg-[var(--sand)]">
          <img
            ref={imageRef}
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"
            alt="Studio founder Amelia Rose looking off-camera in soft window light"
            className="w-full h-[120%] -top-[10%] object-cover absolute"
          />
        </div>

        {}
        <div className="col-span-1 md:col-span-7 flex items-center justify-start py-20 md:py-24 px-8 md:px-24">
          <div ref={contentRef} className="w-full max-w-[560px] flex flex-col items-start text-left">
            {}
            <div className="flex flex-col items-start">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                Our Philosophy
              </span>
              <span
                className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
                aria-hidden="true"
              />
            </div>

            {}
            <h1
              className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em]"
              style={{ fontSize: "clamp(2.75rem, 5.5vw, 5.5rem)" }}
            >
              A room built to{" "}
              <em className="font-serif italic font-light text-[var(--gold)]">
                listen
              </em>{" "}
              first.
            </h1>

            {}
            <div className="font-sans mt-8 text-[16px] md:text-[18px] text-[var(--ink)] leading-relaxed flex flex-col gap-6 max-w-[480px]">
              <p>
                RADIANTGLOW began as a small answer to a large problem:
                appointments that rush the person out of their own skin. We
                built the opposite.
              </p>
              <p>
                Every service here begins with attention and ends with
                confidence. What happens in between is craft.
              </p>
            </div>

            {}
            <div className="font-serif italic font-light text-[20px] text-[var(--ink)] mt-8">
              Amelia Rose, <span className="font-serif font-light text-[15px] not-italic text-[var(--taupe)]">Founder</span>
            </div>

            {}
            <div className="mt-8">
              <Link
                to="#team"
                className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] relative group py-1 focus:outline-none"
              >
                Meet the artisans
                <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
