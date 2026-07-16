"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/components/common/Link";

interface Post {
  id: number;
  category: string;
  title: string;
  titleItalic: string;
  dek: string;
  author: string;
  date: string;
  image: string;
}

const allPosts: Post[] = [
  {
    id: 1,
    category: "Skincare",
    title: "The restoration of the skin",
    titleItalic: "barrier",
    dek: "How lipid replenishment and plant sterols help defend sensitive skin from environmental stressors.",
    author: "Clara Vance",
    date: "April 5, 2026",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "Hair",
    title: "How natural texture finds its",
    titleItalic: "fall",
    dek: "Working with the natural weight and coil of your hair rather than fighting against it for effortless wear.",
    author: "Amelia Rose",
    date: "March 28, 2026",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "Wellness",
    title: "The luxury of unhurried",
    titleItalic: "minutes",
    dek: "Creating intentional pockets of silence in your morning to regulate cortisol and center focus.",
    author: "Julian Cross",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    category: "Studio Life",
    title: "Designing a sensory treatment",
    titleItalic: "room",
    dek: "Behind the scenes of selecting our custom plaster walls, line-draped windows, and signature soundscapes.",
    author: "Amelia Rose",
    date: "March 2, 2026",
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    category: "Skincare",
    title: "Cold-pressed botanicals vs. synthetic",
    titleItalic: "oils",
    dek: "A molecular comparison of oil absorption rates and why cold extraction preserves vital skin nutrition.",
    author: "Clara Vance",
    date: "February 24, 2026",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 6,
    category: "Hair",
    title: "The history of botanical styling",
    titleItalic: "formulas",
    dek: "Tracing the origin of hair nourishing clays and natural wax resins from ancient rituals to modern styling.",
    author: "David Vance",
    date: "February 10, 2026",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
  },
];

const featuredPost: Post = {
  id: 0,
  category: "Skincare",
  title: "The quiet science of layering your evening",
  titleItalic: "ritual",
  dek: "Understanding molecular weight and absorption rates is key to facial oil efficacy. We outline the correct sequence for botanical ingredients.",
  author: "Amelia Rose",
  date: "March 12, 2026",
  image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop",
};

interface LatestInsightsProps {
  activeCategory: string;
}

export default function LatestInsights({ activeCategory }: LatestInsightsProps) {
  const [currentPage, setCurrentPage] = useState(1);

  // Filter posts
  const filteredGridPosts = allPosts.filter((post) => {
    if (activeCategory === "All") return true;
    return post.category.toLowerCase() === activeCategory.toLowerCase();
  });

  // Check if featured post matches filter
  const showFeatured =
    activeCategory === "All" ||
    featuredPost.category.toLowerCase() === activeCategory.toLowerCase();

  return (
    <section className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-16 md:py-24 px-6 flex justify-center border-t border-[var(--hairline)]">
      <div className="w-full max-w-[1200px]">
        {}
        {showFeatured && (
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-stretch">
              <div className="col-span-1 md:col-span-6 relative aspect-[4/5] md:aspect-auto overflow-hidden bg-[var(--greige)]">
                <div className="w-full h-full relative overflow-hidden group">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className="col-span-1 md:col-span-6 flex flex-col justify-center px-4 md:px-12 text-left">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  Featured &mdash; {featuredPost.category}
                </span>
                <h2
                  className="font-serif mt-4 font-light leading-[1.1] tracking-[-0.01em] text-[var(--ink)] hover:text-[var(--gold)] transition-colors duration-300 cursor-pointer"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}
                >
                  {featuredPost.title}{" "}
                  <em className="font-serif italic font-light text-[var(--gold)]">
                    {featuredPost.titleItalic}
                  </em>
                  .
                </h2>
                <p className="font-sans text-[15px] text-[var(--taupe)] mt-4 leading-relaxed">
                  {featuredPost.dek}
                </p>
                <div className="font-sans text-[13px] text-[var(--taupe)]/70 mt-6">
                  By {featuredPost.author} &bull; {featuredPost.date}
                </div>
                <div className="mt-8">
                  <Link
                    to={`/post/post/${featuredPost.id}`}
                    className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] relative group py-1 focus:outline-none"
                  >
                    Read the essay
                    <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--ink)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-[var(--hairline)] my-16" aria-hidden="true" />
          </div>
        )}

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-16">
          {filteredGridPosts.map((post) => (
            <Link
              key={post.id}
              to={`/post/post/${post.id}`}
              className="group flex flex-col items-start focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-3 p-2 rounded"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--greige)]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6 flex flex-col items-start text-left w-full">
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  {post.category}
                </span>
                <h4 className="font-serif text-[18px] md:text-[20px] font-light text-[var(--ink)] mt-2 leading-snug group-hover:text-[var(--gold)] transition-colors duration-300 line-clamp-2 h-[56px]">
                  {post.title}{" "}
                  <em className="font-serif italic font-light text-[var(--gold)]">
                    {post.titleItalic}
                  </em>
                  .
                </h4>
                <div className="font-sans text-[12px] text-[var(--taupe)]/70 mt-2">
                  {post.date}
                </div>
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] relative group-hover:text-[var(--gold)] py-1 mt-4 block">
                  Read more
                  <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {}
        <div className="w-full flex items-center justify-center gap-6 mt-20 border-t border-[var(--hairline)] pt-8">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
            className="text-[var(--taupe)] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[var(--ink)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex gap-4 items-center">
            <button
              onClick={() => setCurrentPage(1)}
              className={`font-sans text-[11px] font-medium uppercase tracking-[0.22em] relative py-1 focus:outline-none ${
                currentPage === 1 ? "text-[var(--gold)]" : "text-[var(--taupe)]"
              }`}
            >
              1
              {currentPage === 1 && (
                <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--gold)]" />
              )}
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`font-sans text-[11px] font-medium uppercase tracking-[0.22em] relative py-1 focus:outline-none ${
                currentPage === 2 ? "text-[var(--gold)]" : "text-[var(--taupe)]"
              }`}
            >
              2
              {currentPage === 2 && (
                <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--gold)]" />
              )}
            </button>
          </div>

          <button
            onClick={() => setCurrentPage(2)}
            disabled={currentPage === 2}
            aria-label="Next page"
            className="text-[var(--taupe)] disabled:opacity-30 disabled:cursor-not-allowed hover:text-[var(--ink)] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
