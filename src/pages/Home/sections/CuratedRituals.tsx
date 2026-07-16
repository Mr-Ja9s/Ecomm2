"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/components/common/Link";

const cards = [
  {
    num: "01",
    category: "HAIR",
    title: "Styling and Colour",
    caption: "Bespoke cuts, editorial styling, and organic color chemistry.",
    bgClass: "bg-[var(--sand)]",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
    to: "/rituals#hair",
  },
  {
    num: "02",
    category: "SKIN",
    title: "Clinical Facials",
    caption: "Advanced botanical treatments, peels, and sculpting massage.",
    bgClass: "bg-[var(--blush)]",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop",
    to: "/rituals#skin",
  },
  {
    num: "03",
    category: "BODY",
    title: "Therapeutic Rituals",
    caption: "Hot stone therapy, clay wraps, and targeted body work.",
    bgClass: "bg-[var(--greige)]",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=600&auto=format&fit=crop",
    to: "/rituals#body",
  },
  {
    num: "04",
    category: "NAILS",
    title: "Manicure & Pedicure",
    caption: "Nail health and polish using clean, toxic-free formulations.",
    bgClass: "style-nails-deeper-sand", // Custom style defined inline or via HSL
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop",
    to: "/rituals#nails",
  },
];

export default function CuratedRituals() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(1);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);

    // Calculate approximate active card index for announcement
    const scrollPos = el.scrollLeft;
    const cardWidth = 380 + 24; // width + gap
    const idx = Math.min(Math.round(scrollPos / cardWidth) + 1, cards.length);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
      checkScroll();
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = 380 + 24;
    const scrollAmount = direction === "left" ? -cardWidth : cardWidth;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-24 md:py-36 overflow-hidden">
      {}
      <div className="mx-auto w-full max-w-[1360px] px-6 md:px-[clamp(1.5rem,5vw,4rem)]">
        <div className="w-full max-w-[760px] text-left md:text-center md:mx-auto mb-16 flex flex-col items-start md:items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            Curated Rituals
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />

          <h2
            className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            Four ways to{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              belong
            </em>{" "}
            to your own reflection.
          </h2>
          <p className="font-sans text-[16px] md:text-[18px] text-[var(--taupe)] mt-4 leading-[1.65]">
            Custom tailored treatments designed by master practitioners. Select
            your discipline below.
          </p>
        </div>
      </div>

      {}
      <div className="relative w-full">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 hide-scrollbar py-4"
          style={{
            paddingLeft: "max(1.5rem, calc((100vw - 1360px) / 2 + 2rem))",
            paddingRight: "max(1.5rem, calc((100vw - 1360px) / 2 + 2rem))",
            scrollSnapType: "x mandatory",
          }}
        >
          {cards.map((card, i) => {
            const cardBg = card.bgClass === "style-nails-deeper-sand" ? "hsl(32 22% 78%)" : "var(--" + card.bgClass.slice(5, -1) + ")";
            return (
              <div
                key={card.category}
                className={`w-[80vw] sm:w-[380px] h-[520px] flex-shrink-0 flex flex-col p-8 justify-between relative group select-none`}
                style={{
                  backgroundColor: card.bgClass === "style-nails-deeper-sand" ? "hsl(32 22% 78%)" : undefined,
                  background: card.bgClass !== "style-nails-deeper-sand" ? cardBg : undefined,
                  scrollSnapAlign: "start",
                }}
              >
                {}
                <div className="w-full h-[60%] overflow-hidden relative bg-black/5">
                  <img
                    src={card.image}
                    alt={`${card.category} illustration`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    draggable="false"
                  />
                </div>

                {}
                <div className="h-[40%] pt-6 flex flex-col items-start justify-between text-left">
                  <div>
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                      {card.num} &mdash; {card.category}
                    </span>
                    <h4 className="font-serif text-[22px] font-light text-[var(--ink)] mt-2">
                      {card.title}
                    </h4>
                    <p className="font-sans text-[14px] text-[var(--taupe)] mt-1.5 line-clamp-2 leading-relaxed">
                      {card.caption}
                    </p>
                  </div>

                  <Link
                    to={card.to}
                    className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] relative group py-1 mt-2 focus:outline-none"
                  >
                    Explore rituals
                    <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--ink)] group-hover:bg-[var(--gold)] transition-colors duration-300" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {}
      <div className="mx-auto w-full max-w-[1360px] px-6 md:px-[clamp(1.5rem,5vw,4rem)] mt-8 flex flex-row items-center justify-between sm:justify-start gap-6">
        {}
        <div className="flex gap-3">
          <button
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="w-11 h-11 rounded-full border border-[var(--ink)] flex items-center justify-center text-[var(--ink)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--ink)] hover:text-[var(--porcelain)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="w-11 h-11 rounded-full border border-[var(--ink)] flex items-center justify-center text-[var(--ink)] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[var(--ink)] hover:text-[var(--porcelain)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {}
        <div
          aria-live="polite"
          className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]"
        >
          {currentIndex} of {cards.length}
        </div>
      </div>
    </section>
  );
}
