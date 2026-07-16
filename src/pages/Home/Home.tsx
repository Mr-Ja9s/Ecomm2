import Navigation from "@/reusable_sections/Header";
import TheArtOfTheGlow from "./sections/TheArtOfTheGlow";
import SignatureExperience from "./sections/SignatureExperience";
import TheSanctuary from "./sections/TheSanctuary";
import CuratedRituals from "./sections/CuratedRituals";
import BeginYourTransformation from "./sections/BeginYourTransformation";
import VoicesOfRadiance from "./sections/VoicesOfRadiance";
import Footer from "@/reusable_sections/Footer";

export default function HomePage() {
  return (
    <div className="w-full bg-[var(--porcelain)] text-[var(--ink)]">
      <Navigation />
      <main>
        <TheArtOfTheGlow />
        <SignatureExperience />
        <TheSanctuary />
        <CuratedRituals />
        <BeginYourTransformation />
        <VoicesOfRadiance />
      </main>
      <Footer />
    </div>
  );
}