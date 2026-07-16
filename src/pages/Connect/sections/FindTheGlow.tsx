"use client";

import { useState } from "react";
import { Link } from "@/components/common/Link";

export default function FindTheGlow() {
  const [markerHovered, setMarkerHovered] = useState(false);

  return (
    <section className="relative w-full h-[520px] md:h-[640px] py-0 bg-[var(--porcelain)] overflow-hidden border-b border-[var(--hairline)]">
      {}
      <div className="absolute inset-0 w-full h-full bg-[var(--porcelain)] select-none">
        {}
        <svg className="w-full h-full min-w-[800px]" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {}
          <path d="M 0,0 L 250,0 Q 240,200 210,400 T 170,640 L 0,640 Z" fill="var(--greige)" opacity="0.8" />
          
          {}
          <g stroke="var(--hairline)" strokeWidth="1.5" fill="none">
            {}
            <line x1="250" y1="120" x2="1000" y2="120" />
            <line x1="230" y1="240" x2="1000" y2="240" />
            <line x1="210" y1="360" x2="1000" y2="360" />
            <line x1="190" y1="480" x2="1000" y2="480" />
            <line x1="170" y1="600" x2="1000" y2="600" />
            
            {}
            <line x1="380" y1="0" x2="300" y2="640" />
            <line x1="540" y1="0" x2="460" y2="640" />
            <line x1="700" y1="0" x2="620" y2="640" />
            <line x1="860" y1="0" x2="780" y2="640" />
          </g>

          {}
          <g fill="var(--taupe)" opacity="0.4" fontSize="10" fontFamily="sans-serif" letterSpacing="2">
            <text x="50" y="300" transform="rotate(-90 50 300)">HUDSON RIVER</text>
            <text x="400" y="140">WEST STREET</text>
            <text x="560" y="260">WASHINGTON ST</text>
            <text x="720" y="380">GREENWICH ST</text>
            <text x="880" y="500">PERRY ST</text>
          </g>
        </svg>

        {}
        <div
          onMouseEnter={() => setMarkerHovered(true)}
          onMouseLeave={() => setMarkerHovered(false)}
          className="absolute left-[70%] top-[45%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
        >
          {}
          <div className="absolute inset-0 rounded-full bg-[var(--gold)]/20 animate-ping scale-150" />
          
          <div
            className="w-12 h-12 rounded-full bg-[var(--gold)] flex items-center justify-center text-[var(--porcelain)] font-serif text-base font-light transition-transform duration-300 shadow-md"
            style={{
              transform: markerHovered ? "scale(1.08)" : "scale(1)",
            }}
          >
            RG
          </div>
        </div>
      </div>

      {}
      <div className="absolute bottom-8 left-6 md:left-12 z-30 max-w-[90%] w-[360px] bg-[var(--porcelain)] border border-[var(--hairline)] p-8 shadow-xl text-left transition-all duration-300 mobile-position-tweak">
        <div className="flex flex-col items-start">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            Find the Glow
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />
        </div>

        <h4 className="font-serif text-[20px] font-normal text-[var(--ink)] mt-6">
          RADIANTGLOW Studio
        </h4>

        <address className="not-italic font-sans text-[14px] text-[var(--taupe)] mt-4 leading-relaxed flex flex-col gap-1">
          <span>118 Perry Street, No. 4</span>
          <span>New York, NY 10014</span>
        </address>

        <div className="mt-8">
          <a
            href="https://maps.google.com/?q=118+Perry+St,+New+York,+NY+10014"
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] hover:text-[var(--gold)] relative group py-1"
          >
            Open in Maps
            <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-position-tweak {
            width: calc(100% - 32px);
            left: 16px;
            bottom: 16px;
          }
        }
      `}</style>
    </section>
  );
}
