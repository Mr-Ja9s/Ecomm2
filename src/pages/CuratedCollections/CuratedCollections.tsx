import "./CuratedCollections.module.css"
import Navigation from "@/reusable_sections/Header"
import Seasonal from "./sections/Seasonal"
import Featured from "./sections/Featured"
import Signature from "./sections/Signature"
import Footer from "@/reusable_sections/Footer"

export default function CuratedCollectionsPage() {

  return (
    <div>
      <Navigation />
      <Seasonal />
      <Featured />
      <Signature />
      <Footer />
    </div>
  )
}
