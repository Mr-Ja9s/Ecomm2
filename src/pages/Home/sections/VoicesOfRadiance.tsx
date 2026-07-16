"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "I came in wanting a haircut. I left feeling like someone had listened to my whole week. Every visit since has felt like a small deliberate pause in an otherwise busy life.",
    author: "ELENA M.",
    year: "LOYAL SINCE 2021",
  },
  {
    quote: "The skin ritual is transcendent. They don't just treat your skin; they create a space where you can let go of the day's weight entirely.",
    author: "SOPHIA K.",
    year: "LOYAL SINCE 2023",
  },
  {
    quote: "A salon that refuses to rush. In a city of noise, RadiantGlow is a masterclass in quiet elegance, attention, and pure craft.",
    author: "MARCUS T.",
    year: "LOYAL SINCE 2022",
  },
];

export default function VoicesOfRadiance() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || isHovered) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, isHovered]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section
      ref={carouselRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full bg-[var(--blush)] text-[var(--ink)] py-28 md:py-40 px-6 md:px-[clamp(1.5rem,5vw,4rem)] flex justify-center focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/50"
      aria-label="Testimonial carousel"
    >
      <div className="w-full max-w-[900px] flex flex-col items-center text-center">
        {}
        <div
          className="font-serif font-light text-[var(--gold)] select-none leading-[0.6] mb-8"
          style={{ fontSize: "clamp(6rem, 12vw, 8rem)" }}
        >
          &ldquo;
        </div>

        {}
        <div className="relative min-h-[160px] md:min-h-[140px] w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full"
            >
              <blockquote
                className="font-serif font-light text-[var(--ink)] leading-[1.4]"
                style={{ fontSize: "clamp(1.5rem, 2.4vw, 2.25rem)" }}
              >
                {testimonials[activeIndex].quote}
              </blockquote>

              <div className="mt-10 flex flex-col items-center">
                {}
                <span
                  className="block h-[1px] w-10 bg-[var(--gold)] mb-4"
                  aria-hidden="true"
                />
                <cite className="not-italic font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  {testimonials[activeIndex].author} &mdash; {testimonials[activeIndex].year}
                </cite>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {}
        <div className="mt-12 flex flex-col sm:flex-row items-center gap-6 justify-center">
          <div className="flex items-center gap-[60px]">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="p-2 text-[var(--taupe)] hover:text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] rounded-full transition-colors"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            {}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--gold)] ${
                    i === activeIndex ? "bg-[var(--gold)]" : "bg-[var(--taupe)]/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="p-2 text-[var(--taupe)] hover:text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)] rounded-full transition-colors"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
