"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/components/common/Link";

export default function Shop() {
  const reduce = useReducedMotion();

  const baseTransition = { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const };

  const fadeUp = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { ...baseTransition, delay: reduce ? 0 : delay },
  });

  const fadeIn = (delay: number) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, delay: reduce ? 0 : delay, ease: "easeOut" as const },
  });

  const pills = [
    { label: "New Arrivals", href: "/ShopPage" },
    { label: "Best Sellers", href: "/ShopPage" },
    { label: "Vendi Essentials", href: "/ShopPage" },
  ];

  return (
    <section data-section-id="33603"
      id="shop-hero"
      data-nav="light"
      className="relative w-full bg-background py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-225 px-6 text-center">
        {}
        <motion.p
          {...fadeIn(0)}
          className="font-sans text-[0.8rem] font-medium uppercase text-taupe"
          style={{ letterSpacing: "0.22em" }}
        >
          THE VENDI CATALOG
        </motion.p>

        {}
        <motion.div
          {...fadeIn(0.1)}
          className="mx-auto mt-8 h-px w-16 bg-gold"
          aria-hidden="true"
        />

        {}
        <motion.h1
          {...fadeUp(0.15)}
          className="mt-8 font-serif font-light text-foreground"
          style={{
            fontSize: "clamp(2.75rem, 7vw, 7rem)",
            lineHeight: 0.98,
            letterSpacing: "-0.015em",
          }}
        >
          Explore <em className="italic font-light">everything</em>
        </motion.h1>

        {}
        <motion.p
          {...fadeUp(0.5)}
          className="mx-auto mt-8 max-w-160 font-sans text-base md:text-lg leading-relaxed text-taupe"
        >
          Discover our full range of premium apparel, curated for modern style, comfort, and effortless daily wear.
        </motion.p>

        {}
        <motion.nav
          {...fadeUp(0.7)}
          aria-label="Shop quick navigation"
          className="mt-8 -mx-6 md:mx-0"
        >
          <ul className="flex items-center gap-4 md:gap-6 justify-start md:justify-center overflow-x-auto pl-6 pr-6 md:px-0 no-scrollbar">
            {pills.map((pill, i) => (
              <li
                data-index={i}
                key={pill.label}
                className="flex items-center gap-4 md:gap-6 shrink-0"
              >
                <Link
                  to={pill.href}
                  className="group relative inline-block whitespace-nowrap font-sans text-sm font-medium text-foreground"
                  style={{ letterSpacing: "0.06em" }}
                >
                  <span className="relative">
                    {pill.label}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 -bottom-1.5 h-px w-0 bg-foreground transition-all duration-300 ease-out group-hover:w-full"
                    />
                  </span>
                </Link>
                {i < pills.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-taupe select-none"
                  >
                    {"\u00B7"}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </motion.nav>
      </div>
    </section>
  );
}