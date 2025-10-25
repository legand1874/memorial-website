import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import About from "@/components/About"
import Legacy from "@/components/Legacy"
import Timeline from "@/components/Timeline"
import Gallery from "@/components/Gallery"
import Footer from "@/components/Footer"
import ScrollProgress from "@/components/ScrollProgress"

export default function Page() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Legacy />
      <Timeline />
      <Gallery />
      <Footer />
    </main>
  )
}
