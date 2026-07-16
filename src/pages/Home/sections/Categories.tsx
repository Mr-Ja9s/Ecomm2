"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/common/Link";
import { EcommerceTermsProvider, useEcommerceTerms } from "@/integrations/wordpress/WordPressEcommerceTermsProvider";
import { WP_Term_Query } from "@/integrations/wordpress/wp_term_query";

gsap.registerPlugin(useGSAP);

const fallbackCategories = [
  {
    name: "Outerwear",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_outerwear.webp",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_outerwear.webp-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_outerwear.webp-wvc-sizes",
  },
  {
    name: "Knitwear",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_knitwear.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_knitwear.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_knitwear.png-wvc-sizes",
  },
  {
    name: "Denim",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_denim.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_denim.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_denim.png-wvc-sizes",
  },
  {
    name: "Footwear",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_footwear.webp",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_footwear.webp-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_footwear.webp-wvc-sizes",
  },
  {
    name: "Essentials",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_essentials.webp",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_essentials.webp-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_essentials.webp-wvc-sizes",
  },
  {
    name: "Accessories",
    image: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_accessories.png",
    srcset: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_accessories.png-wvc-srcset",
    sizes: "https://wpvc-images.s3.us-east-1.amazonaws.com/images/1735519/img/vendi_accessories.png-wvc-sizes",
  },
];

function CategoryCard({
  name,
  image,
  srcset,
  sizes,
  link,
  index,
  isDynamic,
}: {
  name: string;
  image: string;
  srcset?: string;
  sizes?: string;
  link: string;
  index: number;
  isDynamic: boolean;
}) {
  return (
    <Link
      to={link}
      data-index={index}
      className="group relative flex flex-col bg-card overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="relative w-full overflow-hidden bg-muted" style={{ aspectRatio: "5 / 6" }}>
        {isDynamic ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <img
            src={image}
            data-wvc-srcset={srcset}
            data-wvc-sizes={sizes}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex items-end justify-between gap-4 px-6 py-8 md:px-8 md:py-10">
        <h3
          className="font-serif font-light text-foreground leading-tight"
          style={{ fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)" }}
        >
          {name}
        </h3>
        <span className="relative inline-flex items-center gap-1.5 text-foreground text-sm font-medium">
          <span className="relative">
            Browse
            <span
              aria-hidden="true"
              className="absolute left-0 -bottom-1 h-px w-full bg-taupe transition-all duration-300 ease-out group-hover:h-[1.5px] group-hover:bg-primary"
            />
          </span>
          <ArrowRight className="h-4 w-4 text-primary" strokeWidth={1.25} />
        </span>
      </div>
    </Link>
  );
}

function CategoriesGridConsumer() {
  const { terms, loading, error } = useEcommerceTerms();

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} data-index={i} className="bg-card">
            <div className="w-full bg-muted animate-pulse" style={{ aspectRatio: "5 / 6" }} />
            <div className="px-6 py-8 md:px-8 md:py-10">
              <div className="h-5 w-32 bg-muted animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error || terms.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {fallbackCategories.map((cat, i) => (
          <CategoryCard
            key={cat.name}
            index={i}
            name={cat.name}
            image={cat.image}
            srcset={cat.srcset}
            sizes={cat.sizes}
            link="/ShopPage"
            isDynamic={false}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {terms.map((term, i) => (
        <CategoryCard
          key={term.id}
          index={i}
          name={term.name}
          image={term.image_url || fallbackCategories[i % fallbackCategories.length].image}
          link={term.link || "/ShopPage"}
          isDynamic={true}
        />
      ))}
    </div>
  );
}

const wp_term_query_params = { taxonomy: "product_cat", per_page: 6, orderby: "name", order: "asc" };
const wp_term_query = new WP_Term_Query(wp_term_query_params);

export default function Categories() {
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".curated-reveal", { y: 24 });
        gsap.to(".curated-reveal", {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: "power2.out",
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".curated-reveal", { opacity: 1, y: 0 });
      });
    },
    { scope: headerRef }
  );

  return (
    <section data-section-id="33468"
      id="style-categories"
      className="bg-background py-32 md:py-44"
    >
      <div className="mx-auto w-full max-w-[1440px]" style={{ paddingLeft: "clamp(24px, 5vw, 96px)", paddingRight: "clamp(24px, 5vw, 96px)" }}>
        <div ref={headerRef} className="mx-auto flex max-w-160 flex-col items-center text-center">
          <span
            className="curated-reveal text-foreground uppercase"
            style={{
              opacity: 0,
              fontSize: "clamp(0.6875rem, 0.8vw, 0.8125rem)",
              fontWeight: 500,
              letterSpacing: "0.22em",
              lineHeight: 1,
            }}
          >
            Vendi Edit
          </span>
          <h2
            className="curated-reveal mt-8 font-serif font-light text-foreground"
            style={{
              opacity: 0,
              fontSize: "clamp(2.25rem, 5.2vw, 5.25rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.02,
            }}
          >
            Shop Collections
          </h2>
          <p
            className="curated-reveal mt-6 text-taupe"
            style={{
              opacity: 0,
              fontSize: "clamp(1.0625rem, 1.15vw, 1.1875rem)",
              lineHeight: 1.6,
            }}
          >
            Modern essentials for every season.
          </p>
          <div
            className="curated-reveal mt-12 h-px w-16 bg-primary"
            style={{ opacity: 0 }}
            aria-hidden="true"
          />
        </div>

        <div className="mt-20 md:mt-24">
          <EcommerceTermsProvider wp_term_query={wp_term_query}>
            <CategoriesGridConsumer />
          </EcommerceTermsProvider>
        </div>
      </div>
    </section>
  );
}