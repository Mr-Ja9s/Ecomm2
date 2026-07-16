"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Seasonal() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = container.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        
        gsap.set(".seasonal-kicker", { y: 16 });
        gsap.set(".seasonal-focal", { y: 24 });
        gsap.set(".seasonal-sub", { y: 16 });
        gsap.set(".seasonal-cta", { y: 16 });

        const tl = gsap.timeline({
          delay: 0.2,
          defaults: { duration: 0.8, ease: "power2.out" },
        });
        tl.to(".seasonal-kicker", { opacity: 1, y: 0 })
          .to(".seasonal-focal", { opacity: 1, y: 0 }, "-=0.68")
          .to(".seasonal-sub", { opacity: 1, y: 0 }, "-=0.68")
          .to(".seasonal-cta", { opacity: 1, y: 0 }, "-=0.68");

        
        const image = el.querySelector(".seasonal-image") as HTMLElement | null;
        if (image) {
          gsap.to(image, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        const refresh = () => ScrollTrigger.refresh();
        requestAnimationFrame(refresh);
        if (document.readyState === "complete") refresh();
        else window.addEventListener("load", refresh, { once: true });
        document.fonts?.ready.then(refresh);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [".seasonal-kicker", ".seasonal-focal", ".seasonal-sub", ".seasonal-cta"],
          { opacity: 1, y: 0 }
        );
      });
    },
    { scope: container }
  );

  return (
    <section data-section-id="33542"
      ref={container}
      id="seasonal-spotlight"
      className="relative w-full overflow-hidden bg-background text-foreground"
      style={{ height: "clamp(560px, 72vh, 780px)" }}
    >
      {}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/seasonal_spotlight_vendi_apparel.png"
          alt="Model wearing VENDI seasonal collection in soft natural light"
          className="seasonal-image absolute inset-0 h-[112%] w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        {}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top right, hsl(25 14% 10% / 0.55) 0%, hsl(25 14% 10% / 0.28) 32%, hsl(25 14% 10% / 0) 62%)",
          }}
          aria-hidden="true"
        />
      </div>

      {}
      <div className="pointer-events-none absolute right-6 top-6 z-10 md:right-10 md:top-10">
        <div
          className="seasonal-seal relative h-20 w-20 md:h-[120px] md:w-[120px]"
          style={{
            animation: "seasonal-rotate 60s linear infinite",
          }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <path
                id="seasonal-seal-path"
                d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0"
              />
            </defs>
            <circle
              cx="60"
              cy="60"
              r="58"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="1"
              opacity="0.85"
            />
            <text
              fill="var(--background)"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "9px",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              <textPath href="#seasonal-seal-path" startOffset="0">
                VENDI MODERN STYLE VENDI MODERN STYLE
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {}
      <div className="relative z-10 flex h-full w-full items-end">
        <div
          className="w-full px-6 pb-10 text-center md:text-left"
          style={{
            paddingLeft: "clamp(1.5rem, 6vw, 4.5rem)",
            paddingRight: "clamp(1.5rem, 6vw, 4.5rem)",
            paddingBottom: "clamp(2.5rem, 6vw, 4.5rem)",
          }}
        >
          <div className="max-w-2xl mx-auto md:mx-0">
            <p
              className="seasonal-kicker font-sans text-[var(--background)]"
              style={{
                opacity: 0,
                fontSize: "clamp(0.6875rem, 0.75vw, 0.8125rem)",
                fontWeight: 500,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              SEASONAL SPOTLIGHT
            </p>

            <h2
              className="seasonal-focal font-serif text-[var(--background)] mt-6"
              style={{
                opacity: 0,
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                letterSpacing: "0.01em",
                lineHeight: 1.1,
              }}
            >
              Style that defines the{" "}
              <em
                style={{
                  fontStyle: "italic",
                  fontWeight: 300,
                }}
              >
                moment.
              </em>
            </h2>

            <p
              className="seasonal-sub font-sans mt-6"
              style={{
                opacity: 0,
                color: "hsl(38 40% 96% / 0.82)",
                fontSize: "clamp(1rem, 1.15vw, 1.1875rem)",
                fontWeight: 400,
                lineHeight: 1.65,
              }}
            >
              Discover our latest collection of premium apparel, crafted for 
              seamless transitions and modern elegance.
            </p>

            <div
              className="seasonal-cta mt-8 inline-block"
              style={{ opacity: 0 }}
            >
              <Link
                to="/ShopPage"
                className="seasonal-cta-link group relative inline-block font-sans text-[var(--background)]"
                style={{
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  paddingBottom: "8px",
                }}
              >
                EXPLORE THE COLLECTION
                <span
                  className="seasonal-cta-underline pointer-events-none absolute left-0 right-0 bottom-0 block"
                  style={{
                    height: "1px",
                    background: "var(--background)",
                    transition:
                      "height 300ms ease-out, background-color 300ms ease-out",
                  }}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes seasonal-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .seasonal-seal { animation: none !important; }
        }
        .seasonal-cta-link:hover .seasonal-cta-underline {
          height: 1.5px;
          background: var(--primary);
        }
      `}</style>
    </section>
  );
}