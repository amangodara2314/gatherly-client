import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { BuilderShowcase } from "../../components/sections/BuilderShowcase"
import { FeaturesSection } from "../../components/sections/FeaturesSection"
import { FinalCtaSection } from "../../components/sections/FinalCtaSection"
import { Footer } from "../../components/sections/Footer"
import { HeroSection } from "../../components/sections/HeroSection"
import { HowItWorksSection } from "../../components/sections/HowItWorksSection"
import { Navbar } from "../../components/sections/Navbar"
import { ValueStrip } from "../../components/sections/ValueStrip"

export function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.replace("#", ""))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }, [hash])

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ValueStrip />
        <FeaturesSection />
        <BuilderShowcase />
        <HowItWorksSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  )
}
