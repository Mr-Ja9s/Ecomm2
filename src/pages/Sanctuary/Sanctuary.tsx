import Navigation from "@/reusable_sections/Header";
import OurPhilosophy from "./sections/OurPhilosophy";
import TheArtisans from "./sections/TheArtisans";
import GoldStandard from "./sections/GoldStandard";
import Footer from "@/reusable_sections/Footer";

export default function SanctuaryPage() {
  return (
    <div className="w-full bg-[var(--porcelain)] text-[var(--ink)]">
      <Navigation />
      <main>
        <OurPhilosophy />
        <TheArtisans />
        <GoldStandard />
      </main>
      <Footer />
    </div>
  );
}
