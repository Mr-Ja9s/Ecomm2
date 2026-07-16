import { useState } from "react";
import Navigation from "@/reusable_sections/Header";
import TheJournal from "./sections/TheJournal";
import LatestInsights from "./sections/LatestInsights";
import Footer from "@/reusable_sections/Footer";

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="w-full bg-[var(--porcelain)] text-[var(--ink)]">
      <Navigation />
      <main>
        <TheJournal
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />
        <LatestInsights activeCategory={activeCategory} />
      </main>
      <Footer />
    </div>
  );
}
