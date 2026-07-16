"use client";

import { WP_Query } from "@/integrations/wordpress/wp_query";
import {
  AddToCartButton,
  EcommerceProductsProvider,
  ProductPrice,
  ProductSortDropdown,
  ProductsFilter,
  useEcommerceProducts,
} from "@/integrations/wordpress/WordPressEcommerceProductsProvider";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";
import * as React from "react";

declare const wvcClient: any;

const cardBgs = ["bg-accent", "bg-card", "bg-muted", "bg-secondary"];

function ProductsGridConsumer() {
  const {
    products,
    loading,
    error,
    refetch,
    total,
    currentPage,
    totalPages,
    hasNext,
    hasPrev,
    setPage,
    nextPage,
    prevPage,
  } = useEcommerceProducts();

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            data-index={i}
            className="aspect-[3/4] animate-pulse bg-muted"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center">
        <p className="mb-4 text-sm text-muted-foreground">
          {"Failed to load items."}
        </p>
        <Button onClick={refetch} variant="outline">
          {"Retry"}
        </Button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-muted-foreground">{"No items match your search."}</p>
      </div>
    );
  }

  const pageNumbers: number[] = [];
  const maxVisible = Math.min(totalPages, 4);
  for (let i = 1; i <= maxVisible; i++) pageNumbers.push(i);

  return (
    <>
      <div className="mb-8 flex items-center justify-between border-b border-border pb-4">
        <p className="font-sans text-sm text-muted-foreground tracking-wide">
          {"Showing "}
          <span className="text-foreground">{total}</span>
          {" items"}
        </p>
        <ProductSortDropdown label="Sort" />
      </div>

      <div className="grid grid-cols-1 gap-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, i) => {
          const bg = cardBgs[i % cardBgs.length];
          return (
            <article
              key={product.id}
              data-index={i}
              className="group flex flex-col"
            >
              <Link to={product.link} className="block">
                <div
                  className={`relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-transparent p-8 transition-all duration-400 ease-out group-hover:border-border ${bg}`}
                >
                  {product.on_sale && (
                    <span className="absolute left-4 top-4 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-primary underline decoration-primary underline-offset-4">
                      {"Sale"}
                    </span>
                  )}
                  {product.featured_image_url ? (
                    <img
                      src={product.featured_image_url}
                      alt={product.title}
                      className="h-full w-full object-contain transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="h-full w-full bg-muted/40" />
                  )}
                </div>
                <div className="mt-5">
                  <h3 className="relative inline-block font-sans text-base font-medium tracking-wide text-foreground">
                    <span className="relative">
                      {product.title}
                      <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 ease-out group-hover:w-full" />
                    </span>
                  </h3>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <p className="font-sans text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {product.categories && product.categories.length > 0
                        ? product.categories[0].name
                        : "Apparel"}
                    </p>
                    <ProductPrice
                      product={product}
                      className="font-sans text-sm font-medium text-foreground"
                    />
                  </div>
                </div>
              </Link>
              <div className="mt-4">
                <AddToCartButton
                  product={product}
                  productId={product.id}
                  variant="link"
                  className="w-full"
                  buttonClassName="bg-primary text-primary-foreground"
                  text="Add to bag →"
                  showQuantity={false}
                />
              </div>
            </article>
          );
        })}
      </div>

      {totalPages > 1 && (
        <nav
          className="mt-20 flex items-center justify-center gap-3 font-sans text-sm"
          aria-label="Pagination"
        >
          <Button
            onClick={prevPage}
            disabled={!hasPrev}
            variant="ghost"
            className="text-muted-foreground transition-colors hover:text-foreground hover:bg-transparent disabled:opacity-40"
          >
            {"Previous"}
          </Button>
          <span className="text-muted-foreground">{"·"}</span>
          {pageNumbers.map((page) => {
            const isActive = page === currentPage;
            return (
              <React.Fragment key={page}>
                <Button
                  onClick={() => setPage(page)}
                  variant="ghost"
                  className={
                    isActive
                      ? "border-b border-primary pb-0.5 text-primary hover:bg-transparent"
                      : "text-muted-foreground transition-colors hover:text-foreground hover:bg-transparent"
                  }
                >
                  {page}
                </Button>
                {page < pageNumbers[pageNumbers.length - 1] && (
                  <span className="text-muted-foreground">{"·"}</span>
                )}
              </React.Fragment>
            );
          })}
          <span className="text-muted-foreground">{"·"}</span>
          <Button
            onClick={nextPage}
            disabled={!hasNext}
            variant="ghost"
            className="text-muted-foreground transition-colors hover:text-foreground hover:bg-transparent disabled:opacity-40"
          >
            {"Next"}
          </Button>
        </nav>
      )}
    </>
  );
}

function MobileFilterDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-foreground/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-card shadow-lg">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <span className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-foreground">
            {"Filter"}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close filters"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <ProductsFilter />
        </div>
      </div>
    </div>
  );
}

export default function Listings() {
  const [filterOpen, setFilterOpen] = React.useState(false);

  const currentWPQueryParams =
    typeof window !== "undefined" && (window as any).wvcClient
      ? (window as any).wvcClient.getCurrentWPQueryParams()
      : {};
  const wp_query = new WP_Query(currentWPQueryParams);

  return (
    <section data-section-id="33654"
      id="product-listings"
      className="bg-background text-foreground py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16">
        <EcommerceProductsProvider wp_query={wp_query}>
          <div className="lg:hidden mb-6 flex items-center justify-between border-b border-border pb-4">
            <Button
              variant="outline"
              onClick={() => setFilterOpen(true)}
              className="gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="font-sans text-xs uppercase tracking-[0.16em]">
                {"Filter"}
              </span>
            </Button>
          </div>

          <div className="flex gap-10">
            <aside className="hidden w-1/4 shrink-0 lg:block">
              <div
                className="sticky top-40 overflow-y-auto border-r border-border bg-card p-8"
                style={{ maxHeight: "calc(100vh - 200px)" }}
              >
                <div className="mb-6">
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                    {"Refine"}
                  </span>
                </div>
                <ProductsFilter />
              </div>
            </aside>

            <div className="w-full lg:w-3/4">
              <ProductsGridConsumer />
            </div>
          </div>

          <MobileFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
          />
        </EcommerceProductsProvider>
      </div>
    </section>
  );
}