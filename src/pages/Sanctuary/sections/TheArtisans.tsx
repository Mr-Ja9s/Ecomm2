"use client";

import { Link } from "@/components/common/Link";

const team = [
  {
    name: "Amelia Rose",
    firstName: "Amelia",
    role: "Founder / Master Stylist",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    bio: "Amelia believes beauty is found in quiet pauses. She designs cuts that fall naturally and colors that catch natural sunlight.",
    to: "/connect#booking",
  },
  {
    name: "Clara Vance",
    firstName: "Clara",
    role: "Master Esthetician",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    bio: "Clara blends botanical enzymes with sculpting massage. Her rituals support natural cellular renewal for lasting luminosity.",
    to: "/connect#booking",
  },
  {
    name: "Julian Cross",
    firstName: "Julian",
    role: "Body Therapist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    bio: "Julian is trained in traditional stone work and myofascial release. He creates slow, restorative sequences to calm the nervous system.",
    to: "/connect#booking",
  },
  {
    name: "Hana Miller",
    firstName: "Hana",
    role: "Nail Specialist",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=400&auto=format&fit=crop",
    bio: "Hana emphasizes non-toxic, botanical care for hands and feet. Her detailed treatments focus on natural nail strength and longevity.",
    to: "/connect#booking",
  },
  {
    name: "David Vance",
    firstName: "David",
    role: "Color Specialist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    bio: "David approaches color as an art of subtle transitions. He hand-paints balayage to create lived-in, multi-dimensional tones.",
    to: "/connect#booking",
  },
  {
    name: "Elise Sterling",
    firstName: "Elise",
    role: "Skin Practitioner",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    bio: "Elise focuses on clinical skin health and dermal barrier support. Her treatments combine active vitamins with deep hydration.",
    to: "/connect#booking",
  },
];

export default function TheArtisans() {
  return (
    <section
      id="team"
      className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-24 md:py-36 px-6 flex justify-center scroll-mt-24"
    >
      <div className="w-full max-w-[1200px]">
        {}
        <div className="mx-auto w-full max-w-[720px] text-center mb-20 flex flex-col items-center">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
            The Artisans
          </span>
          <span
            className="block mt-3 h-[1px] w-10 bg-[var(--gold)]"
            aria-hidden="true"
          />

          <h2
            className="font-serif mt-6 font-light leading-[1.08] tracking-[-0.005em] text-[var(--ink)]"
            style={{ fontSize: "clamp(2rem, 4.4vw, 4.25rem)" }}
          >
            Hands that have{" "}
            <em className="font-serif italic font-light text-[var(--gold)]">
              practiced
            </em>{" "}
            their attention.
          </h2>
          <p className="font-sans text-[16px] text-[var(--taupe)] mt-4 max-w-[480px]">
            Meet the practitioners dedicated to slow craft and detailed care.
          </p>
        </div>

        {}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-16 md:gap-y-20">
          {team.map((artisan) => (
            <Link
              key={artisan.name}
              to={artisan.to}
              className="group flex flex-col items-start focus:outline-none focus:ring-2 focus:ring-[var(--ink)] focus:ring-offset-3 p-2 rounded"
            >
              {}
              <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--greige)]">
                <img
                  src={artisan.image}
                  alt={artisan.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>

              {}
              <div className="mt-6 flex flex-col items-start w-full text-left">
                <h3 className="font-serif text-[22px] font-light text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors duration-300">
                  {artisan.name}
                </h3>
                <span
                  className="block h-[1px] w-10 bg-[var(--gold)] mt-3 mb-2"
                  aria-hidden="true"
                />
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  {artisan.role}
                </span>
                <p className="font-sans text-[14px] text-[var(--taupe)] mt-3 leading-relaxed max-w-[320px]">
                  {artisan.bio}
                </p>

                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--taupe)] relative group/btn py-1 mt-4 block">
                  Book with {artisan.firstName}
                  <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--taupe)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
