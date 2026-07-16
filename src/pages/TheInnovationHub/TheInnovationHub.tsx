import "./TheInnovationHub.module.css"
import Navigation from "@/reusable_sections/Header"
import Heritage from "./sections/Heritage"
import Performance from "./sections/Performance"
import Join from "./sections/Join"
import Footer from "@/reusable_sections/Footer"

export default function TheInnovationHubPage() {

  return (
    <div>
      <Navigation />
      <Heritage />
      <Performance />
      <Join />
      <Footer />
    </div>
  )
}
