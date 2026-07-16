"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WooCommerceCartBlock } from "@/integrations/wordpress/WooCommerceCartBlock";

export default function Cart() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section data-section-id="33639"
      id="cart-content"
      data-nav="light"
      className="bg-background text-foreground py-24 md:py-32"
    >
      <div
        className="mx-auto w-full"
        style={{
          maxWidth: "1240px",
          paddingLeft: "clamp(20px, 5vw, 72px)",
          paddingRight: "clamp(20px, 5vw, 72px)",
        }}
      >
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p
            className="font-sans text-muted-foreground uppercase"
            style={{
              fontSize: "clamp(0.6875rem, 0.75vw, 0.8125rem)",
              fontWeight: 500,
              letterSpacing: "0.22em",
              lineHeight: 1,
              marginBottom: "1.5rem",
            }}
          >
            YOUR SELECTION
          </p>
          <h1
            className="font-serif text-foreground"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.005em",
              maxWidth: "820px",
            }}
          >
            A <em className="italic">final</em> look at your style
          </h1>

          <div
            aria-hidden="true"
            className="w-full"
            style={{
              height: "1px",
              backgroundColor: "var(--border)",
              marginTop: "48px",
            }}
          />
        </motion.div>

        <div
          className="bg-background"
          style={{
            paddingTop: "48px",
            paddingBottom: "32px",
          }}
        >
          <WooCommerceCartBlock />
        </div>
      </div>
    </section>
  );
}