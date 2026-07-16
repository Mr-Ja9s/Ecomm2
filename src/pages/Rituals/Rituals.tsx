import Navigation from "@/reusable_sections/Header";
import ServiceMenu from "./sections/ServiceMenu";
import OurExpertise from "./sections/OurExpertise";
import ConsultationPath from "./sections/ConsultationPath";
import Footer from "@/reusable_sections/Footer";

export default function RitualsPage() {
  return (
    <div className="w-full bg-[var(--porcelain)] text-[var(--ink)]">
      <Navigation />
      <main>
        <ServiceMenu />
        <OurExpertise />
        <ConsultationPath />
      </main>
      <Footer />
    </div>
  );
}
