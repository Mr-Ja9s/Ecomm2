"use client";

import React from "react";
import { Tag, Folder } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { EcommerceProductsProvider, useEcommerceProducts, VariableProductAddToCart, ProductPrice } from "@/integrations/wordpress/WordPressEcommerceProductsProvider";
import { WP_Query } from "@/integrations/wordpress/wp_query";

function SingleProductConsumer() {
  const { products, loading, error } = useEcommerceProducts();

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="aspect-square bg-muted animate-pulse" />
        <div className="space-y-6">
          <div className="h-10 bg-muted animate-pulse w-3/4" />
          <div className="h-8 bg-muted animate-pulse w-1/3" />
          <div className="h-24 bg-muted animate-pulse" />
          <div className="h-12 bg-muted animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Failed to load item.</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Item not found.</p>
      </div>
    );
  }

  const product = products[0];
  const specifications =
    product.customFields && typeof product.customFields === "object"
      ? Object.entries(product.customFields).filter(
          ([key, value]) =>
            value !== null &&
            value !== undefined &&
            value !== "" &&
            typeof value !== "object" &&
            !["price", "sale_price", "regular_price"].includes(key)
        )
      : [];

  return (
    <article className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      {}
      <div className="relative">
        <div className="aspect-square overflow-hidden bg-accent">
          {product.featured_image_url ? (
            <img
              src={product.featured_image_url}
              alt={product.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <span className="text-sm uppercase tracking-widest">{"No image"}</span>
            </div>
          )}
        </div>
        {product.on_sale && (
          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground uppercase tracking-widest text-xs px-3 py-1">
            {"Sale"}
          </Badge>
        )}
      </div>

      {}
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          {product.categories && product.categories.length > 0 && (
            <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
              {product.categories.map((c) => c.name).join(" / ")}
            </div>
          )}

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
            {product.title}
          </h1>

          <ProductPrice
            product={product}
            as="div"
            className="text-2xl md:text-3xl font-serif text-foreground"
          />
        </div>

        {product.short_description && (
          <div
            className="text-base leading-relaxed text-muted-foreground [&_p]:mb-3 [&_p:last-child]:mb-0"
            dangerouslySetInnerHTML={{ __html: product.short_description }}
          />
        )}

        <Separator className="bg-border" />

        {}
        <div className="flex flex-col gap-4">
          <VariableProductAddToCart
            product={product}
            className="w-full"
            buttonClassName="bg-primary text-primary-foreground w-full h-12 uppercase tracking-[0.2em] text-xs font-medium rounded-none"
          />
        </div>

        <Separator className="bg-border" />

        {}
        <div className="flex flex-col gap-4 text-sm">
          {product.categories && product.categories.length > 0 && (
            <div className="flex items-start gap-3">
              <Folder className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-muted-foreground uppercase tracking-widest text-xs">
                  {"Category:"}
                </span>
                {product.categories.map((cat, i) => (
                  <span
                    key={cat.id}
                    data-index={i}
                    className="text-foreground"
                  >
                    {cat.name}
                    {i < product.categories.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
            </div>
          )}

          {product.tags && product.tags.length > 0 && (
            <div className="flex items-start gap-3">
              <Tag className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-muted-foreground uppercase tracking-widest text-xs">
                  {"Tags:"}
                </span>
                {product.tags.map((tag, i) => (
                  <Badge
                    key={tag.id}
                    data-index={i}
                    variant="outline"
                    className="border-border text-foreground text-xs"
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {}
        {product.long_description && (
          <div className="pt-6 border-t border-border">
            <h2 className="font-serif text-2xl md:text-3xl font-light mb-6 text-foreground">
              {"Details"}
            </h2>
            <div
              className="prose prose-sm max-w-none text-muted-foreground leading-relaxed [&_p]:mb-4 [&_h2]:font-serif [&_h2]:text-xl [&_h3]:font-serif [&_h3]:text-lg [&_a]:text-foreground [&_strong]:text-foreground"
              dangerouslySetInnerHTML={{ __html: product.long_description }}
            />
          </div>
        )}

        {}
        {specifications.length > 0 && (
          <div className="pt-6 border-t border-border">
            <h2 className="font-serif text-2xl md:text-3xl font-light mb-6 text-foreground">
              {"Specs"}
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {specifications.map(([key, value], i) => (
                <div
                  key={key}
                  data-index={i}
                  className="flex flex-col gap-1 py-2 border-b border-border/60"
                >
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {key.replace(/_/g, " ")}
                  </dt>
                  <dd className="text-sm text-foreground">
                    {String(value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Product() {
  const currentWPQueryParams =
    typeof window !== "undefined" && window.wvcClient
      ? window.wvcClient.getCurrentWPQueryParams()
      : {};
  const wp_query = new WP_Query(currentWPQueryParams);

  return (
    <section data-section-id="33608"
      id="single-product-template-section"
      data-nav="light"
      className="bg-background text-foreground py-16 md:py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EcommerceProductsProvider wp_query={wp_query}>
          <SingleProductConsumer />
        </EcommerceProductsProvider>
      </div>
    </section>
  );
}