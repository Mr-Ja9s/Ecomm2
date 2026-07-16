"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  AddToCartButton,
  EcommerceProductsProvider,
  ProductPrice,
  useEcommerceProducts,
} from "@/integrations/wordpress/WordPressEcommerceProductsProvider";
import { Link } from "@/components/common/Link";
import { WP_Query } from "@/integrations/wordpress/wp_query";

gsap.registerPlugin(useGSAP);

function MorningRitualCards() {
  const { products, loading, error } = useEcommerceProducts();

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            data-index={i}
            className="aspect-[4/5] md:aspect-[3/5] bg-secondary animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
        Unable to load the current collection at this moment.
      </p>
    );
  }

  if (!products || products.length === 0) {
    return (
      <p className="text-center text-sm" style={{ color: "var(--muted-foreground)" }}>
        The collection is being curated.
      </p>
    );
  }

  const backdrops = ["bg-secondary", "bg-card", "bg-secondary"];

  return (
    <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
      {products.slice(0, 3).map((product, i) => {
        const ingredient =
          product.categories && product.categories.length > 0
            ? product.categories.map((c) => c.name).slice(0, 2).join(" \u00B7 ")
            : product.tags && product.tags.length > 0
              ? product.tags.map((t) => t.name).slice(0, 2).join(" \u00B7 ")
              : "";

        return (
          <article
            key={product.id}
            data-index={i}
            className={`group relative flex flex-col aspect-[4/5] md:aspect-[3/5] ${backdrops[i % 3]} p-8 md:p-10`}
          >
            <Link
              to={product.link}
              className="flex flex-1 items-center justify-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={product.title}
            >
              {product.featured_image_url ? (
                <img
                  src={product.featured_image_url}
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="h-full w-full bg-background/40" />
              )}
            </Link>

            <div className="mt-6 flex flex-col gap-2">
              <Link
                to={product.link}
                className="font-serif font-light text-2xl md:text-[28px] leading-tight tracking-tight focus:outline-none"
                style={{ color: "var(--foreground)" }}
              >
                {product.title}
              </Link>

              {ingredient && (
                <p
                  className="text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {ingredient}
                </p>
              )}

              <ProductPrice
                product={product}
                className="text-sm mt-1"
              />

              <div className="mt-3">
                <AddToCartButton
                  product={product}
                  productId={product.id}
                  variant="link"
                  className="w-full"
                  buttonClassName="bg-primary text-primary-foreground"
                  text="Add to cart"
                  showQuantity={false}
                />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Featured() {
  const container = useRef<HTMLDivElement>(null);

  const wp_query = new WP_Query({ per_page: 3, orderby: "date", order: "desc" });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".mr-reveal", { y: 24 });
        gsap.to(".mr-reveal", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".mr-reveal", { opacity: 1, y: 0 });
      });
    },
    { scope: container }
  );

  return (
    <section data-section-id="33515"
      id="featured-series"
      data-nav="light"
      className="bg-background py-24 md:py-36"
    >
      <div
        ref={container}
        className="mx-auto w-full max-w-[1440px] px-5 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-[720px] text-center mb-16">
          <p
            className="mr-reveal font-sans text-xs md:text-[13px] font-medium uppercase"
            style={{
              opacity: 0,
              color: "var(--foreground)",
              letterSpacing: "0.22em",
            }}
          >
            VENDI Essentials
          </p>

          <h2
            className="mr-reveal font-serif font-light mt-6 leading-[1.08] tracking-tight"
            style={{
              opacity: 0,
              color: "var(--foreground)",
              fontSize: "clamp(2.25rem, 5vw, 4.75rem)",
            }}
          >
            {"Designed for "}
            <em className="italic font-light">modern</em>
            {" living."}
          </h2>

          <div
            className="mr-reveal mx-auto mt-10 h-px w-20"
            style={{ opacity: 0, backgroundColor: "var(--border)" }}
            aria-hidden="true"
          />

          <p
            className="mr-reveal mx-auto mt-10 max-w-140 text-base md:text-lg leading-relaxed"
            style={{ opacity: 0, color: "var(--muted-foreground)" }}
          >
            A curated selection of high-quality apparel crafted for comfort, 
            durability, and style. Every piece is designed to elevate your 
            everyday wardrobe with ease.
          </p>
        </div>

        <div className="mr-reveal" style={{ opacity: 0 }}>
          <EcommerceProductsProvider wp_query={{ per_page: 3, orderby: "date", order: "desc" }}>
            <MorningRitualCards />
          </EcommerceProductsProvider>
        </div>
      </div>
    </section>
  );
}