import Navigation from "@/reusable_sections/Header";
import FindTheGlow from "./sections/FindTheGlow";
import LetsTalk from "./sections/LetsTalk";
import StayRadiant from "./sections/StayRadiant";
import Footer from "@/reusable_sections/Footer";

export default function ConnectPage() {
  return (
    <div className="w-full bg-[var(--porcelain)] text-[var(--ink)]">
      <Navigation />
      <main>
        <FindTheGlow />
        <LetsTalk />
        <StayRadiant />
      </main>
      <Footer />
    </div>
  );
}
