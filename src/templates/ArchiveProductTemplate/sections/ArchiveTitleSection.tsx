"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  EcommerceTermsProvider,
  useEcommerceTerms,
} from "@/integrations/wordpress/WordPressEcommerceTermsProvider";
import {
  ShopBreadcrumbsProvider,
  useShopBreadcrumbs,
} from "@/integrations/wordpress/WordPressEcommerceShopBreadcrumbs";
import { WP_Term_Query } from "@/integrations/wordpress/wp_term_query";

declare const wvcClient: {
  getCurrentWPTermQueryParams: () => Record<string, any>;
};

function ArchiveBreadcrumbsConsumer() {
  const { links, loading, error } = useShopBreadcrumbs();

  if (loading || error || links.length === 0) return null;

  const lastIndex = links.length - 1;

  return (
    <Breadcrumb>
      <BreadcrumbList className="text-muted-foreground">
        {links.map((link, i) => (
          <BreadcrumbItem
            data-index={i}
            key={link.href}
            className="text-sm tracking-wide"
          >
            {i === lastIndex ? (
              <BreadcrumbPage className="font-serif text-foreground italic">
                {link.title}
              </BreadcrumbPage>
            ) : (
              <>
                <BreadcrumbLink
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.title}
                </BreadcrumbLink>
                <BreadcrumbSeparator className="text-muted-foreground/60" />
              </>
            )}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function ArchiveTitleConsumer() {
  const { terms, loading, error } = useEcommerceTerms();

  if (loading) {
    return (
      <div className="mt-6 space-y-4">
        <div className="h-14 w-2/3 bg-muted/40 animate-pulse rounded-md" />
        <div className="h-4 w-full max-w-xl bg-muted/30 animate-pulse rounded-md" />
      </div>
    );
  }

  if (error || terms.length === 0) {
    return (
      <div className="mt-6">
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground tracking-tight leading-tight">
          VENDI Shop
        </h1>
      </div>
    );
  }

  const term = terms[0];

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 mb-4">
        <span
          className="inline-block h-px w-10"
          style={{ backgroundColor: "var(--primary)" }}
        />
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-sans">
          {term.taxonomy === "product_tag" ? "Style" : "Category"}
        </span>
      </div>
      <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium text-foreground tracking-tight leading-[1.05]">
        {term.name}
      </h1>
      {term.description && (
        <p
          className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground font-default leading-relaxed"
          dangerouslySetInnerHTML={{ __html: term.description }}
        />
      )}
    </div>
  );
}

export default function Archive() {
  const current_wp_term_query_params =
    typeof window !== "undefined" && (window as any).wvcClient
      ? (window as any).wvcClient.getCurrentWPTermQueryParams()
      : {};
  const wp_term_query = new WP_Term_Query(current_wp_term_query_params);

  return (
    <section data-section-id="25593"
      id="archive-title"
      data-nav="light"
      className="relative bg-background text-foreground w-full overflow-hidden"
    >
      {}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-96 h-96 rounded-lg opacity-[0.08] blur-3xl -translate-y-1/3 translate-x-1/4"
        style={{ backgroundColor: "var(--primary)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 h-72 rounded-lg opacity-[0.06] blur-3xl translate-y-1/3 -translate-x-1/4"
        style={{ backgroundColor: "var(--chart-2)" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-44 lg:pb-24">
        {}
        <ShopBreadcrumbsProvider>
          <ArchiveBreadcrumbsConsumer />
        </ShopBreadcrumbsProvider>

        {}
        <EcommerceTermsProvider wp_term_query={wp_term_query}>
          <ArchiveTitleConsumer />
        </EcommerceTermsProvider>

        {}
        <div className="mt-12 md:mt-16 flex items-center gap-4">
          <span
            className="h-px flex-1 max-w-[120px]"
            style={{ backgroundColor: "var(--border)" }}
          />
          <span
            className="inline-block h-1.5 w-1.5 rounded-lg"
            style={{ backgroundColor: "var(--primary)" }}
          />
          <span
            className="h-px flex-1"
            style={{ backgroundColor: "var(--border)" }}
          />
        </div>
      </div>
    </section>
  );
}