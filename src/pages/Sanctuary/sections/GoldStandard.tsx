"use client";

import { Link } from "@/components/common/Link";

const brands = [
  { name: "AĒSOP", style: "font-serif tracking-[0.25em]" },
  { name: "BOTANIST", style: "font-sans tracking-[0.35em] font-light" },
  { name: "ORIBE", style: "font-serif italic tracking-[0.2em] font-medium" },
  { name: "KJAER WEIS", style: "font-sans tracking-[0.3em] font-medium" },
  { name: "SANS [C]", style: "font-mono tracking-[0.15em]" },
  { name: "VINTNER'S", style: "font-serif tracking-[0.3em] uppercase font-light" },
];

export default function GoldStandard() {
  return (
    <section className="w-full bg-[var(--greige)] text-[var(--ink)] py-24 md:py-32 px-6 flex justify-center">
      <div className="w-full max-w-[1080px] text-center flex flex-col items-center">
        {}
        <div className="mb-16 flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            The Gold Standard
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />

          <h2
            className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            The{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              houses
            </em>{" "}
            we keep company with.
          </h2>
          <p className="font-sans text-[16px] text-[var(--taupe)] mt-4 max-w-[600px] leading-relaxed">
            Every product on our shelves has been chosen for what it does — and
            what it refuses to do.
          </p>
        </div>

        {}
        <div className="w-full border-y border-[var(--hairline)] py-12 mb-12">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 md:gap-10 items-center justify-items-center">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className={`text-[var(--taupe)] opacity-60 hover:opacity-100 hover:text-[var(--ink)] transition-all duration-300 select-none cursor-default flex items-center justify-center h-12 text-sm md:text-base ${brand.style}`}
              >
                {brand.name}
              </div>
            ))}
          </div>
        </div>

        {}
        <div>
          <Link
            to="/journal"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] relative group py-1 focus:outline-none"
          >
            The full ingredient philosophy
            <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
          </Link>
        </div>
      </div>
    </section>
  );
}
