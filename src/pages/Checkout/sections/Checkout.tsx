"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { WooCommerceCheckoutBlock } from "@/integrations/wordpress/WooCommerceCheckoutBlock";

gsap.registerPlugin(useGSAP);

export default function Checkout() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".header-item", { y: 24 });
        gsap.to(".header-item", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".header-item", { opacity: 1, y: 0 });
      });
    },
    { scope: container }
  );

  return (
    <section data-section-id="33511"
      id="checkout-content"
      data-nav="light"
      className="bg-background text-foreground py-16 md:py-24"
    >
      <div
        ref={container}
        className="mx-auto w-full max-w-300 px-5 sm:px-8 md:px-12 lg:px-20"
      >
        {}
        <div className="mb-12 flex flex-col items-center text-center">
          <span
            className="header-item font-sans text-xs font-medium uppercase text-muted-foreground"
            style={{ opacity: 0, letterSpacing: "0.22em" }}
          >
            {"SECURE PAYMENT"}
          </span>

          <h1
            className="header-item mt-6 font-serif font-light text-foreground"
            style={{
              opacity: 0,
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
            }}
          >
            {"Your "}
            <em className="font-light italic">{"Vendi"}</em>
            {" order."}
          </h1>

          <div
            className="header-item mt-8 h-px w-20 bg-border"
            style={{ opacity: 0 }}
            aria-hidden="true"
          />

          <p
            className="header-item mt-6 max-w-md font-sans text-sm text-muted-foreground"
            style={{ opacity: 0, letterSpacing: "0.01em", lineHeight: 1.5 }}
          >
            {"Complete your purchase with total ease."}
          </p>
        </div>

        {}
        <div className="w-full">
          <WooCommerceCheckoutBlock />
        </div>
      </div>
    </section>
  );
}