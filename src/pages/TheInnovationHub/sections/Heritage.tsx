"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Heritage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = container.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".heritage-image", { y: 20 });
        gsap.to(".heritage-image", {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });

        gsap.set(".heritage-reveal", { y: 20 });
        gsap.to(".heritage-reveal", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });

        gsap.to(".heritage-divider", {
          width: "40px",
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          delay: 0.42,
        });

        
        gsap.to(".heritage-seal", {
          rotation: 360,
          duration: 40,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });

        const refresh = () => ScrollTrigger.refresh();
        requestAnimationFrame(refresh);
        if (document.readyState === "complete") refresh();
        else window.addEventListener("load", refresh, { once: true });
        document.fonts?.ready.then(refresh);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([".heritage-image", ".heritage-reveal"], { opacity: 1, y: 0 });
        gsap.set(".heritage-divider", { width: "40px" });
      });
    },
    { scope: container }
  );

  return (
    <section data-section-id="33648"
      id="our-design-dna"
      className="bg-background text-foreground py-32 md:py-44 overflow-hidden"
    >
      <div ref={container} className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-y-0 items-center">
          {}
          <div className="lg:col-span-7 w-full">
            <div
              className="heritage-image relative w-full aspect-[16/11] lg:aspect-[4/3] overflow-hidden"
              style={{ opacity: 0 }}
            >
              <img
                src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_fabric_texture.webp"
                alt="Close-up of premium textile weave showing intricate thread detail and soft lighting"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {}
          <div className="lg:col-span-5 w-full px-5 lg:px-0 lg:pl-24">
            <div className="relative max-w-[480px] mx-auto lg:mx-0">
              {}
              <div className="absolute right-0 -top-4 lg:-top-8 pointer-events-none">
                <svg
                  className="heritage-seal w-[72px] h-[72px] lg:w-24 lg:h-24"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="58"
                    stroke="var(--primary)"
                    strokeWidth="1"
                    fill="none"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="42"
                    stroke="var(--primary)"
                    strokeWidth="0.5"
                    fill="none"
                    opacity="0.4"
                  />
                  <defs>
                    <path
                      id="heritage-seal-circle"
                      d="M 60,60 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <text
                    fill="var(--primary)"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "7.5px",
                      letterSpacing: "0.24em",
                      fontWeight: 500,
                      textTransform: "uppercase",
                    }}
                  >
                    <textPath href="#heritage-seal-circle" startOffset="0">
                      {"VENDI \u00B7 MODERN APPAREL \u00B7 VENDI \u00B7 MODERN APPAREL \u00B7"}
                    </textPath>
                  </text>
                  {}
                  <g
                    stroke="var(--primary)"
                    strokeWidth="1"
                    fill="none"
                    transform="translate(60,60)"
                  >
                    <ellipse cx="-9" cy="0" rx="7" ry="5" />
                    <ellipse cx="9" cy="0" rx="7" ry="5" />
                    <path d="M -2,0 L 2,0" />
                  </g>
                </svg>
              </div>

              {}
              <p
                className="heritage-reveal font-default text-xs uppercase"
                style={{
                  opacity: 0,
                  color: "var(--foreground)",
                  letterSpacing: "0.22em",
                  fontWeight: 500,
                }}
              >
                <span style={{ opacity: 0.7 }}>Quality</span>
              </p>

              {}
              <h2
                className="heritage-reveal font-serif mt-6 text-foreground"
                style={{
                  opacity: 0,
                  fontWeight: 300,
                  fontSize: "clamp(2.25rem, 5.2vw, 4.75rem)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.005em",
                }}
              >
                {"Design, truly "}
                <em style={{ fontStyle: "italic", fontWeight: 300 }}>refined</em>
              </h2>

              {}
              <div
                className="heritage-divider mt-8 h-px"
                style={{
                  width: 0,
                  backgroundColor: "var(--primary)",
                }}
                aria-hidden="true"
              />

              {}
              <div className="mt-8 space-y-6">
                <p
                  className="heritage-reveal font-default text-foreground"
                  style={{
                    opacity: 0,
                    fontSize: "clamp(1rem, 1.15vw, 1.1875rem)",
                    lineHeight: 1.65,
                  }}
                >
                  <span style={{ opacity: 0.82 }}>
                    Our fabrics are sourced from sustainable mills, woven with
                    precision to ensure durability and comfort. Every stitch
                    reflects our commitment to modern, clean aesthetics.
                  </span>
                </p>
                <p
                  className="heritage-reveal font-default text-foreground"
                  style={{
                    opacity: 0,
                    fontSize: "clamp(1rem, 1.15vw, 1.1875rem)",
                    lineHeight: 1.65,
                  }}
                >
                  <span style={{ opacity: 0.82 }}>
                    We prioritize performance in every garment, creating pieces
                    that move with you. Experience the perfect balance of
                    innovative design and everyday wearability.
                  </span>
                </p>
              </div>

              {}
              <div className="heritage-reveal mt-10" style={{ opacity: 0 }}>
                <Link
                  to="/TheInnovationHubPage"
                  className="heritage-cta group inline-flex items-center gap-2 font-default text-sm uppercase text-foreground"
                  style={{
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                  }}
                >
                  <span
                    className="heritage-cta-label border-b pb-1 transition-colors duration-200"
                    style={{
                      borderColor: "var(--foreground)",
                    }}
                  >
                    Explore our process
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .heritage-cta:hover .heritage-cta-label {
          border-color: var(--primary);
          color: var(--primary);
        }
        .heritage-cta:hover {
          color: var(--primary);
        }
        @media (prefers-reduced-motion: reduce) {
          .heritage-seal {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}