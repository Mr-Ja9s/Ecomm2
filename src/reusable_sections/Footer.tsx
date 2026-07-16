"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { Link } from "@/components/common/Link";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
        },
      }
    );
  }, [prefersReducedMotion]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer
      ref={containerRef}
      className="w-full bg-[var(--porcelain)] text-[var(--ink)] overflow-hidden"
    >
      {}
      <div className="mx-auto max-w-[1360px] px-[clamp(1.5rem,5vw,4rem)] pt-20 pb-10 md:pt-24">
        <div className="grid grid-cols-12 gap-8 md:gap-6">
          {}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
              The Studio
            </h4>
            <address className="not-italic font-sans text-[15px] leading-relaxed text-[var(--ink)] flex flex-col gap-1">
              <span>118 Perry Street, No. 4</span>
              <span>New York, NY 10014</span>
            </address>
            <div className="font-sans text-[15px] text-[var(--taupe)] mt-2">
              Tue-Sat 10am-7pm
            </div>
            <a
              href="tel:2125550140"
              className="font-sans text-[15px] text-[var(--ink)] underline underline-offset-4 hover:text-[var(--gold)] transition-colors duration-200 mt-1"
            >
              (212) 555-0140
            </a>
          </div>

          {}
          <div className="col-span-6 md:col-span-2 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
              Rituals
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Hair", to: "/rituals#hair" },
                { label: "Skin", to: "/rituals#skin" },
                { label: "Body", to: "/rituals#body" },
                { label: "Nails", to: "/rituals#nails" },
                { label: "Gifting", to: "/ShopPage" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-sans text-[15px] text-[var(--taupe)] hover:text-[var(--ink)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {}
          <div className="col-span-6 md:col-span-2 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
              Studio
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "About", to: "/sanctuary" },
                { label: "Team", to: "/sanctuary#team" },
                { label: "Journal", to: "/journal" },
                { label: "Careers", to: "/connect" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-sans text-[15px] text-[var(--taupe)] hover:text-[var(--ink)] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-4">
            <h4 className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
              Inner Circle
            </h4>
            <p className="font-sans text-[15px] text-[var(--taupe)] max-w-[320px]">
              Receive occasional invitations, seasonal hair & skin notes, and journal entries.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex flex-col sm:flex-row items-stretch gap-4 sm:gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b border-[var(--hairline)] py-3 px-1 text-[15px] text-[var(--ink)] placeholder-[var(--taupe)]/60 focus:outline-none focus:border-[var(--gold)] transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-[var(--gold)] text-[var(--porcelain)] text-[11px] font-sans font-medium uppercase tracking-[0.14em] hover:bg-[hsl(38_48%_46%)] transition-colors duration-250 focus:outline-none focus:ring-2 focus:ring-[var(--ink)]"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-[var(--success)] text-xs font-sans mt-2">
                  Thank you for subscribing to our Inner Circle.
                </p>
              )}
            </form>
          </div>
        </div>

        {}
        <div className="w-full h-px bg-[var(--hairline)] mt-16" />
      </div>

      {}
      <div className="relative w-full flex flex-col items-center">
        {}
        <div className="relative w-full text-center select-none pointer-events-none">
          <h1
            ref={wordmarkRef}
            className="font-serif font-light text-[var(--ink)] leading-[0.8] tracking-[-0.02em] whitespace-nowrap select-none"
            style={{
              fontSize: "clamp(3.5rem, 18vw, 20rem)",
              marginBottom: "-0.15em", // Bleeds the bottom 15% off the page
            }}
          >
            RADIANTGLOW
          </h1>
        </div>

        {}
        <div className="w-full border-t border-[var(--hairline)] bg-[var(--porcelain)] py-6 z-10">
          <div className="mx-auto max-w-[1360px] px-[clamp(1.5rem,5vw,4rem)] flex flex-col sm:flex-row justify-between items-center gap-4 text-[13px] text-[var(--taupe)] font-sans">
            <div>
              &copy; 2026 RADIANTGLOW. Crafted with intention.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[var(--ink)] transition-colors duration-200">Instagram</a>
              <a href="#" className="hover:text-[var(--ink)] transition-colors duration-200">Pinterest</a>
              <Link to="/journal" className="hover:text-[var(--ink)] transition-colors duration-200">Journal</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}