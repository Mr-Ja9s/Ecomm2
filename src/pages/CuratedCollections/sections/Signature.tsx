"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const scents = [
  { name: "Urban Minimalist" },
  { name: "Avant-Garde Cut" },
  { name: "Streetwear Edge" },
  { name: "Tailored Classic" },
];

export default function Signature() {
  const container = useRef<HTMLElement>(null);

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

          if (!reduced) {
            gsap.to(".discovery-image", {
              y: 40,
              ease: "none",
              scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });

            gsap.from(".discovery-reveal", {
              opacity: 0,
              y: 24,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: {
                trigger: container.current,
                start: "top 85%",
              },
            });
          }
        }
      );
    },
    { scope: container }
  );

  return (
    <section data-section-id="25636"
      ref={container}
      id="the-signature-piece"
      data-nav="light"
      className="w-full bg-background text-foreground py-32 md:py-44 overflow-hidden"
    >
      <div className="mx-auto max-w-340 px-[clamp(20px,5vw,80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center">
          {}
          <div className="lg:col-span-7 order-1">
            <div className="relative overflow-hidden aspect-[4/5] w-full">
              <img
                src="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_signature_look.png"
                data-wvc-srcset="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_signature_look.png-wvc-srcset"
                data-wvc-sizes="https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_signature_look.png-wvc-sizes"
                alt="VENDI signature apparel collection featuring modern tailored silhouettes on neutral background"
                loading="lazy"
                decoding="async"
                className="discovery-image w-full h-full object-cover"
              />
            </div>
          </div>

          {}
          <div className="lg:col-span-5 order-2 lg:pl-8 pt-8 lg:pt-0">
            <div className="max-w-[460px]">
              {}
              <div className="discovery-reveal mb-7">
                <span
                  className="block font-sans font-medium uppercase text-foreground"
                  style={{
                    fontSize: "clamp(0.6875rem, 0.75vw, 0.8125rem)",
                    letterSpacing: "0.22em",
                    lineHeight: 1,
                  }}
                >
                  {"New Arrival"}
                </span>
                <div className="mt-4 h-px w-12 bg-primary" />
              </div>

              {}
              <h2
                className="discovery-reveal font-serif font-light text-foreground mb-7"
                style={{
                  fontSize: "clamp(2.25rem, 5vw, 4.5rem)",
                  letterSpacing: "-0.005em",
                  lineHeight: 1.08,
                }}
              >
                {"The Signature "}
                <em className="italic">{"Look"}</em>
              </h2>

              {}
              <p
                className="discovery-reveal font-sans font-normal text-muted-foreground mb-7"
                style={{
                  fontSize: "clamp(1rem, 1.15vw, 1.1875rem)",
                  lineHeight: 1.65,
                }}
              >
                {"Four essential pieces — curated for the modern wardrobe. Experience the VENDI standard of quality and design."}
              </p>

              {}
              <ul className="discovery-reveal space-y-3 mb-7">
                {scents.map((scent, i) => (
                  <li
                    key={scent.name}
                    data-index={i}
                    className="flex items-center gap-3"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-primary shrink-0" />
                    <span
                      className="font-serif font-normal text-foreground"
                      style={{
                        fontSize: "clamp(1.125rem, 1.5vw, 1.5rem)",
                        lineHeight: 1.3,
                      }}
                    >
                      {scent.name}
                    </span>
                  </li>
                ))}
              </ul>

              {}
              <div className="discovery-reveal flex items-baseline gap-4 mb-7 pt-2 border-t border-border">
                <span
                  className="font-sans font-medium text-foreground pt-6"
                  style={{ fontSize: "1.25rem" }}
                >
                  {"$199"}
                </span>
                <span
                  className="font-sans text-muted-foreground pt-6"
                  style={{
                    fontSize: "clamp(0.75rem, 0.85vw, 0.875rem)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {"Free express shipping"}
                </span>
              </div>

              {}
              <div className="discovery-reveal mb-5">
                <Button
                  className="w-full h-auto bg-primary text-primary-foreground hover:bg-primary/90 font-sans font-medium uppercase px-8 py-4 transition-all duration-200"
                  style={{
                    fontSize: "0.8125rem",
                    letterSpacing: "0.14em",
                  }}
                >
                  {"Add to Cart"}
                </Button>
              </div>

              {}
              <div className="discovery-reveal">
                <Link
                  to="/ShopPage"
                  className="inline-block font-sans font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors duration-200"
                  style={{
                    fontSize: "clamp(0.75rem, 0.85vw, 0.875rem)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {"View collection →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}