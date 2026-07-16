"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/components/common/Link";
import { Button } from "@/components/ui/button";

const promoMessages = [
  "COMPLIMENTARY CONSULTATION WITH ANY FIRST BOOKING",
  "THE ART OF SELF CARE — CHOOSE RADIANTGLOW",
  "EXPERIENCE UNHURRIED LUXURY IN THE WEST VILLAGE",
];

const navigationLinks = [
  { label: "Rituals", to: "/rituals" },
  { label: "Sanctuary", to: "/sanctuary" },
  { label: "Journal", to: "/journal" },
  { label: "Gifting", to: "/ShopPage" }, // Link to shop for gifting
  { label: "Connect", to: "/connect" },
];

export default function Navigation() {
  const [promoIndex, setPromoIndex] = useState(0);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % promoMessages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredCategory(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handlePrevPromo = () => {
    setPromoIndex((prev) => (prev - 1 + promoMessages.length) % promoMessages.length);
  };

  const handleNextPromo = () => {
    setPromoIndex((prev) => (prev + 1) % promoMessages.length);
  };

  // Mega menu panel content
  const renderMegaMenu = () => {
    return (
      <motion.div
        ref={megaMenuRef}
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute left-0 right-0 top-full z-40 border-b border-[var(--hairline)] bg-[var(--porcelain)] text-[var(--ink)]"
        onMouseEnter={() => setHoveredCategory("Rituals")}
        onMouseLeave={() => setHoveredCategory(null)}
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-12 gap-8 px-[clamp(1.5rem,5vw,4rem)] py-14">
          {}
          <div className="col-span-5 grid grid-cols-4 gap-4">
            {[
              {
                title: "Hair",
                links: [
                  { label: "Styling & Colour", to: "/rituals#hair" },
                  { label: "Scalp Treatments", to: "/rituals#hair" },
                  { label: "Restorative Masques", to: "/rituals#hair" },
                ],
              },
              {
                title: "Skin",
                links: [
                  { label: "Signature Facials", to: "/rituals#skin" },
                  { label: "Microcurrent", to: "/rituals#skin" },
                  { label: "Luminous Peels", to: "/rituals#skin" },
                ],
              },
              {
                title: "Body",
                links: [
                  { label: "Hot Stone Ritual", to: "/rituals#body" },
                  { label: "Clay Wrap Therapy", to: "/rituals#body" },
                  { label: "Lymphatic Drainage", to: "/rituals#body" },
                ],
              },
              {
                title: "Nails",
                links: [
                  { label: "Nail Care & Polish", to: "/rituals#nails" },
                  { label: "Hydrating Manicures", to: "/rituals#nails" },
                  { label: "Botanical Pedicures", to: "/rituals#nails" },
                ],
              },
            ].map((col, i) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        onClick={() => setHoveredCategory(null)}
                        className="font-sans text-[13px] text-[var(--taupe)] hover:text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-2 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {}
          <div className="col-span-7 grid grid-cols-2 gap-6">
            {[
              {
                label: "Signature Facials",
                image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
                to: "/rituals#skin",
              },
              {
                label: "Bridal Styling",
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=600&auto=format&fit=crop",
                to: "/rituals#hair",
              },
            ].map((feature, i) => (
              <Link
                key={feature.label}
                to={feature.to}
                onClick={() => setHoveredCategory(null)}
                className="group flex flex-col bg-[var(--sand)] relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[var(--ink)]"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[var(--greige)]">
                  <img
                    src={feature.image}
                    alt={feature.label}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-end justify-between p-6 bg-[var(--sand)]">
                  <h4 className="font-serif text-[18px] font-normal text-[var(--ink)]">
                    {feature.label}
                  </h4>
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] border-b border-[var(--ink)] pb-0.5 group-hover:border-[var(--gold)] group-hover:text-[var(--gold)] transition-colors duration-300">
                    Explore
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--porcelain)] text-[var(--ink)] shadow-sm">
      {}
      <div className="h-[32px] w-full bg-[var(--oxblood)] flex items-center justify-between px-6 md:px-12 relative overflow-hidden select-none">
        <div className="flex-1 flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={promoIndex}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--cream)] text-center line-clamp-1"
            >
              {promoMessages[promoIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-1.5 z-10 absolute right-4 md:right-8">
          <button
            onClick={handlePrevPromo}
            aria-label="Previous announcement"
            className="text-[var(--cream)] hover:text-white p-1 focus:outline-none focus:ring-1 focus:ring-[var(--cream)]"
          >
            <ChevronLeft className="h-3 w-3" />
          </button>
          <button
            onClick={handleNextPromo}
            aria-label="Next announcement"
            className="text-[var(--cream)] hover:text-white p-1 focus:outline-none focus:ring-1 focus:ring-[var(--cream)]"
          >
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {}
      <div className="relative h-[76px] w-full bg-[var(--porcelain)] border-b border-[var(--hairline)] flex items-center">
        <div className="mx-auto w-full max-w-[1360px] px-[clamp(1.5rem,5vw,4rem)] grid grid-cols-12 items-center">
          {}
          <div className="col-span-6 md:col-span-3 flex items-center">
            <Link
              to="/"
              className="font-serif text-[22px] font-normal uppercase tracking-[0.14em] text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] rounded"
            >
              RADIANTGLOW
            </Link>
          </div>

          {}
          <nav className="hidden md:col-span-6 md:flex md:items-center md:justify-center gap-[40px]">
            {navigationLinks.map((link) => (
              <div
                key={link.label}
                className="relative py-2"
                onMouseEnter={() => link.label === "Rituals" || link.label === "Sanctuary" ? setHoveredCategory("Rituals") : setHoveredCategory(null)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <Link
                  to={link.to}
                  className="font-sans text-[15px] font-medium tracking-[0.06em] text-[var(--ink)] hover:text-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] transition-colors duration-200 relative group py-1"
                >
                  {link.label}
                  <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--gold)] scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
                </Link>
              </div>
            ))}
          </nav>

          {}
          <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4">
            <Button
              asChild
              className="hidden md:inline-flex h-auto px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.14em] rounded-[0px]"
              style={{
                backgroundColor: "var(--gold)",
                color: "var(--porcelain)",
              }}
            >
              <Link to="/connect#booking">Book</Link>
            </Button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 text-[var(--ink)] hover:bg-[var(--greige)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] md:hidden"
            >
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {}
        <AnimatePresence>
          {hoveredCategory === "Rituals" && renderMegaMenu()}
        </AnimatePresence>
      </div>

      {}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={reduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduceMotion ? { x: 0 } : { x: "100%" }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute right-0 top-0 bottom-0 w-[85%] max-w-[400px] bg-[var(--porcelain)] text-[var(--ink)] flex flex-col p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {}
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4 mb-6">
                <span className="font-serif text-lg font-normal uppercase tracking-[0.14em]">
                  RADIANTGLOW
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1 text-[var(--ink)] hover:bg-[var(--greige)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)]"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>

              {}
              <nav className="flex flex-col gap-6 overflow-y-auto flex-1">
                {navigationLinks.map((link) => (
                  <div key={link.label} className="flex flex-col gap-2">
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="font-serif text-[24px] font-light tracking-tight hover:text-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--ink)] rounded"
                    >
                      {link.label}
                    </Link>
                    {link.label === "Rituals" && (
                      <div className="pl-4 flex flex-col gap-2 border-l border-[var(--hairline)]">
                        <Link to="/rituals#hair" onClick={() => setMobileOpen(false)} className="font-sans text-sm text-[var(--taupe)]">Hair Rituals</Link>
                        <Link to="/rituals#skin" onClick={() => setMobileOpen(false)} className="font-sans text-sm text-[var(--taupe)]">Skin Rituals</Link>
                        <Link to="/rituals#body" onClick={() => setMobileOpen(false)} className="font-sans text-sm text-[var(--taupe)]">Body Rituals</Link>
                        <Link to="/rituals#nails" onClick={() => setMobileOpen(false)} className="font-sans text-sm text-[var(--taupe)]">Nail Rituals</Link>
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {}
              <div className="border-t border-[var(--hairline)] pt-6 mt-auto">
                <Button
                  asChild
                  className="w-full h-auto py-4 font-sans text-xs font-medium uppercase tracking-[0.22em] rounded-[0px]"
                  style={{
                    backgroundColor: "var(--gold)",
                    color: "var(--porcelain)",
                  }}
                >
                  <Link to="/connect#booking" onClick={() => setMobileOpen(false)}>Book Appointment</Link>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}