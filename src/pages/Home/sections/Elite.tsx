"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Link } from "@/components/common/Link";
import {
  EcommerceProductsProvider,
  useEcommerceProducts,
  AddToCartButton,
  ProductPrice,
} from "@/integrations/wordpress/WordPressEcommerceProductsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const wp_query_params = { per_page: 3, orderby: "date", order: "desc" as const };
const wp_query = new WP_Query(wp_query_params);

function SignatureHeader() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          normal: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const conditions = context.conditions as {
            reduced: boolean;
            normal: boolean;
          };
          if (conditions.reduced) {
            gsap.set(".signature-reveal", { opacity: 1, y: 0 });
            return;
          }
          gsap.from(".signature-reveal", {
            opacity: 0,
            y: 24,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container.current,
              start: "top 85%",
            },
          });
        }
      );
    },
    { scope: container }
  );

  return (
    <div
      ref={container}
      className="mx-auto mb-16 md:mb-24 max-w-[680px] text-center"
    >
      <div className="signature-reveal flex flex-col items-center">
        <span
          className="text-[11px] md:text-[13px] font-medium uppercase font-sans"
          style={{ letterSpacing: "0.22em", color: "var(--foreground)" }}
        >
          The Vendi Edit
        </span>
        <span
          className="mt-4 block h-px w-12"
          style={{ backgroundColor: "var(--gold)" }}
          aria-hidden="true"
        />
      </div>
      <h2
        className="signature-reveal mt-8 font-serif font-light text-foreground"
        style={{
          fontSize: "clamp(2.25rem, 5vw, 4.5rem)",
          lineHeight: 1.08,
          letterSpacing: "-0.005em",
        }}
      >
        Modern Style, <em className="italic font-light">Refined Daily</em>
      </h2>
      <p
        className="signature-reveal mt-6 font-sans"
        style={{
          color: "var(--muted-foreground)",
          fontSize: "clamp(1rem, 1.15vw, 1.1875rem)",
          lineHeight: 1.65,
        }}
      >
        Our core selection — the essential pieces that define the Vendi look.
      </p>
    </div>
  );
}

function SignatureProducts() {
  const { products, loading, error, refetch } = useEcommerceProducts();

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            data-index={i}
            className="p-10 animate-pulse"
            style={{ backgroundColor: "var(--card)" }}
          >
            <div
              className="aspect-square"
              style={{ backgroundColor: "var(--muted)" }}
            />
            <div
              className="mt-8 h-3 w-24"
              style={{ backgroundColor: "var(--muted)" }}
            />
            <div
              className="mt-4 h-6 w-40"
              style={{ backgroundColor: "var(--muted)" }}
            />
            <div
              className="mt-3 h-4 w-full"
              style={{ backgroundColor: "var(--muted)" }}
            />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center flex flex-col items-center gap-4 font-sans" style={{ color: "var(--muted-foreground)" }}>
        <span>Unable to load the collection.</span>
        <Button variant="outline" size="sm" onClick={refetch}>
          Retry
        </Button>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <p className="text-center font-sans" style={{ color: "var(--muted-foreground)" }}>
        No items available at this moment.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {products.map((product, i) => (
        <article
          key={product.id}
          data-index={i}
          className="group p-8 md:p-10 flex flex-col"
          style={{ backgroundColor: "var(--card)" }}
        >
          <Link to={product.link} className="block">
            <div
              className="relative overflow-hidden"
              style={{ backgroundColor: "var(--muted)" }}
            >
              <div className="aspect-square flex items-center justify-center p-6">
                {product.featured_image_url ? (
                  <img
                    src={product.featured_image_url}
                    alt={product.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{ backgroundColor: "var(--muted)" }}
                  />
                )}
              </div>
            </div>
          </Link>

          <div className="mt-8 flex flex-col flex-1">
            <span
              className="font-sans text-[12px] uppercase font-medium"
              style={{ letterSpacing: "0.2em", color: "var(--muted-foreground)" }}
            >
              Vendi Apparel
            </span>

            <Link to={product.link} className="mt-3 inline-block">
              <h3
                className="font-serif font-light text-foreground relative inline-block"
                style={{
                  fontSize: "clamp(1.125rem, 1.5vw, 1.5rem)",
                  lineHeight: 1.3,
                }}
              >
                <span
                  className="relative"
                  dangerouslySetInnerHTML={{ __html: product.title }}
                />
                <span
                  className="absolute left-0 -bottom-1 h-px w-0 group-hover:w-full transition-all duration-300 ease-out"
                  style={{ backgroundColor: "var(--gold)" }}
                  aria-hidden="true"
                />
              </h3>
            </Link>

            {product.short_description ? (
              <div
                className="mt-3 font-sans line-clamp-2 [&_p]:m-0"
                style={{
                  color: "var(--muted-foreground)",
                  fontSize: "0.9375rem",
                  lineHeight: 1.6,
                }}
                dangerouslySetInnerHTML={{ __html: product.short_description }}
              />
            ) : null}

            <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t border-border">
              <ProductPrice
                product={product}
                className="font-sans font-medium text-foreground text-base"
              />
              <AddToCartButton
                product={product}
                productId={product.id}
                variant="outline"
                size="sm"
                text="Add"
                showQuantity={false}
                className="w-auto"
                buttonClassName="bg-primary text-primary-foreground"
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Elite() {
  return (
    <section data-section-id="25649"
      id="elite-selection"
      className="w-full bg-background text-foreground"
    >
      <div
        className="mx-auto py-24 md:py-32 lg:py-44"
        style={{
          maxWidth: "1360px",
          paddingLeft: "clamp(20px, 5vw, 80px)",
          paddingRight: "clamp(20px, 5vw, 80px)",
        }}
      >
        <SignatureHeader />
        <EcommerceProductsProvider wp_query={wp_query}>
          <SignatureProducts />
        </EcommerceProductsProvider>
      </div>
    </section>
  );
}