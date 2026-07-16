"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const images = [
  {
    id: "a",
    url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop",
    alt: "Treatment room in warm morning light",
    gridClass: "col-span-12 sm:col-span-5 h-[320px] md:h-[520px]",
  },
  {
    id: "b",
    url: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop",
    alt: "Close-up of hands cradling a ceramic bowl",
    gridClass: "col-span-6 sm:col-span-4 h-[240px] md:h-[380px]",
  },
  {
    id: "c",
    url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop",
    alt: "A shelf of gold-labeled spa products",
    gridClass: "col-span-6 sm:col-span-3 h-[240px] md:h-[380px]",
  },
  {
    id: "d",
    url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=800&auto=format&fit=crop",
    alt: "Reception lounge chaise in soft light",
    gridClass: "col-span-6 sm:col-span-3 h-[240px] md:h-[440px]",
  },
  {
    id: "e",
    url: "https://images.unsplash.com/photo-1519415510236-8a57900c2690?q=80&w=800&auto=format&fit=crop",
    alt: "Aerial view of pedicure basin with rose petals",
    gridClass: "col-span-6 sm:col-span-4 h-[240px] md:h-[440px]",
  },
  {
    id: "f",
    url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop",
    alt: "Floor to ceiling window with drapes",
    gridClass: "col-span-12 sm:col-span-5 h-[320px] md:h-[380px]",
  },
];

export default function TheSanctuary() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReducedMotion) return;

      const items = mosaicRef.current?.querySelectorAll(".mosaic-item");
      if (items) {
        gsap.fromTo(
          Array.from(items),
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: mosaicRef.current,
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
      className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-24 md:py-36 px-6 md:px-[clamp(1.5rem,5vw,4rem)]"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {}
        <div className="mx-auto w-full max-w-[720px] text-center mb-16 flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            The Sanctuary
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />

          <h2
            className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            Rooms that{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              breathe
            </em>{" "}
            alongside you.
          </h2>
          <p className="font-sans text-[14px] text-[var(--taupe)] mt-4">
            Designed for stillness, shadow, and natural light.
          </p>
        </div>

        {}
        <div className="w-full flex justify-center mb-16">
          <div
            ref={mosaicRef}
            className="grid grid-cols-12 gap-4 w-full max-w-[1560px]"
          >
            {images.map((img) => (
              <div
                key={img.id}
                className={`mosaic-item ${img.gridClass} overflow-hidden bg-[var(--greige)] relative group`}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {}
        <div className="w-full flex justify-center mt-12">
          <Link
            to="/sanctuary"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] relative group py-1"
          >
            View the full lookbook
            <span className="absolute left-0 right-0 bottom-[-4px] h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] group-hover:bottom-[-6px] transition-all duration-250" />
          </Link>
        </div>
      </div>
    </section>
  );
}
