"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Link } from "@/components/common/Link";

interface Service {
  name: string;
  duration: string;
  price: string;
  description: string;
}

interface CategorySection {
  id: string;
  num: string;
  title: string;
  titleItalic: string;
  desc: string;
  services: Service[];
}

const sectionsData: CategorySection[] = [
  {
    id: "hair",
    num: "01",
    title: "Hair",
    titleItalic: "Rituals",
    desc: "We approach hair as a natural extension of your personal style. Our cuts and color chemistry are tailored to move organically with your texture.",
    services: [
      {
        name: "The Signature Cut and Style",
        duration: "75 min",
        price: "$185",
        description: "A tailored cut designed to work with your natural texture, followed by an unhurried styling session using organic styling elixirs.",
      },
      {
        name: "Organic Balayage and Gloss",
        duration: "150 min",
        price: "$320",
        description: "Sun-painted highlights using non-toxic botanical formulations, finished with a hydrating gloss treatment for deep luster.",
      },
      {
        name: "Restorative Herbal Masque",
        duration: "45 min",
        price: "$95",
        description: "A steam-enhanced infusion of organic chamomile, nettle, and jojoba oils to restore moisture and shine to compromised hair.",
      },
    ],
  },
  {
    id: "skin",
    num: "02",
    title: "Skin",
    titleItalic: "Rituals",
    desc: "Intelligent skincare that respects the dermal barrier. We combine active botanicals with modern microcurrent to lift, clarify, and illuminate.",
    services: [
      {
        name: "The Signature Glow Facial",
        duration: "90 min",
        price: "$210",
        description: "A restorative treatment combining double cleansing, deep botanical hydration, custom mask, and signature lymphatic facial massage.",
      },
      {
        name: "Microcurrent Sculpting Therapy",
        duration: "60 min",
        price: "$175",
        description: "Non-invasive toning that uses low-level electrical currents to lift and contour facial muscles, restoring immediate definition.",
      },
      {
        name: "Luminous Enzyme Peel",
        duration: "45 min",
        price: "$130",
        description: "A gentle fruit-acid exfoliation that lifts dead cells and stimulates renewal without causing irritation or redness.",
      },
    ],
  },
  {
    id: "body",
    num: "03",
    title: "Body",
    titleItalic: "Rituals",
    desc: "A deliberate pause for the nervous system. Our body therapies integrate heat, mineral clay, and attentive hands to release deeply held stress.",
    services: [
      {
        name: "Warm Basalt Stone Ritual",
        duration: "90 min",
        price: "$240",
        description: "Smooth, heated basalt stones placed on key energy centers combined with custom oils to melt deep muscle tension and calm the spirit.",
      },
      {
        name: "Clay Wrap & Purifying Scrub",
        duration: "75 min",
        price: "$195",
        description: "A full-body herbal exfoliation followed by a warm mineral-rich clay wrap to detoxify, remineralize, and nourish dry skin.",
      },
      {
        name: "Lymphatic Drainage Massage",
        duration: "75 min",
        price: "$180",
        description: "A gentle, rhythmic massage designed to stimulate natural lymphatic flow, assisting in fluid drainage and reducing systemic puffiness.",
      },
    ],
  },
  {
    id: "nails",
    num: "04",
    title: "Nail",
    titleItalic: "Rituals",
    desc: "Nourishment for the hands and feet using clean, toxic-free formulations. We focus on natural strength, hydration, and minimal refinement.",
    services: [
      {
        name: "The Botanical Manicure",
        duration: "45 min",
        price: "$70",
        description: "Nourishing nail shaping, cuticle hydration, and massage with cold-pressed botanical oils, finished with clean non-toxic polish.",
      },
      {
        name: "Rose Petal Pedicure",
        duration: "60 min",
        price: "$95",
        description: "A warm foot bath with hand-harvested rose petals, sugar scrub, reflexology massage, and nail care using vegan, toxic-free formulations.",
      },
    ],
  },
];

export default function OurExpertise() {
  // Map of active accordion item index per category section
  // e.g. { "hair": 0 } means the first item of hair is open
  const [openIndexes, setOpenIndexes] = useState<Record<string, number | null>>({
    hair: null,
    skin: null,
    body: null,
    nails: null,
  });

  const toggleAccordion = (sectionId: string, idx: number) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [sectionId]: prev[sectionId] === idx ? null : idx,
    }));
  };

  return (
    <section className="w-full bg-[var(--porcelain)] text-[var(--ink)] py-24 md:py-36 px-6 flex justify-center">
      <div className="w-full max-w-[1200px] flex flex-col gap-24">
        {sectionsData.map((sect, sectionIdx) => (
          <div key={sect.id} id={sect.id} className="scroll-mt-24">
            {}
            {sectionIdx > 0 && (
              <div className="w-full h-px bg-[var(--hairline)] mb-24" aria-hidden="true" />
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
              {}
              <div className="col-span-1 md:col-span-4 md:sticky md:top-32 h-fit flex flex-col items-start gap-4">
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--taupe)]">
                  {sect.num} &mdash; {sect.id.toUpperCase()}
                </span>
                <h2 className="font-serif text-[28px] md:text-[36px] font-light leading-tight text-[var(--ink)]">
                  {sect.title}{" "}
                  <em className="font-serif italic font-light text-[var(--gold)]">
                    {sect.titleItalic}
                  </em>
                  .
                </h2>
                <p className="font-sans text-[15px] text-[var(--taupe)] leading-relaxed max-w-[320px]">
                  {sect.desc}
                </p>
                <span
                  className="block h-[1px] w-10 bg-[var(--gold)] mt-2"
                  aria-hidden="true"
                />
              </div>

              {}
              <div className="col-span-1 md:col-span-8 flex flex-col">
                <div className="border-t border-[var(--hairline)]">
                  {sect.services.map((svc, svcIdx) => {
                    const isOpen = openIndexes[sect.id] === svcIdx;
                    return (
                      <div
                        key={svc.name}
                        className="border-b border-[var(--hairline)] py-6 px-3 hover:bg-[var(--greige)]/30 transition-colors duration-200"
                      >
                        {}
                        <button
                          onClick={() => toggleAccordion(sect.id, svcIdx)}
                          className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center text-left gap-2 sm:gap-4 focus:outline-none"
                        >
                          <div className="flex-1">
                            <h4 className="font-serif text-[18px] md:text-[20px] font-normal text-[var(--ink)]">
                              {svc.name}
                            </h4>
                          </div>
                          <div className="flex items-center gap-6 text-sm w-full sm:w-auto justify-between sm:justify-end">
                            <span className="font-sans text-[var(--taupe)]">
                              {svc.duration}
                            </span>
                            <span className="font-sans font-medium text-[var(--ink)]">
                              {svc.price}
                            </span>
                            <div className="p-1">
                              <Plus
                                className={`h-4 w-4 text-[var(--taupe)] transition-transform duration-250 ${
                                  isOpen ? "rotate-45" : ""
                                }`}
                              />
                            </div>
                          </div>
                        </button>

                        {}
                        <div
                          className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen ? "max-h-[200px] mt-4" : "max-h-0"
                          }`}
                        >
                          <div className="flex flex-col gap-4 items-start pl-0 pr-6">
                            <p className="font-sans text-[15px] text-[var(--taupe)] leading-relaxed">
                              {svc.description}
                            </p>
                            <Link
                              to="/connect#booking"
                              className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink)] relative group py-1 focus:outline-none"
                            >
                              Book this ritual
                              <span className="absolute left-0 right-0 bottom-0 h-[1px] bg-[var(--ink)] group-hover:bg-[var(--gold)] transition-colors duration-250" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
