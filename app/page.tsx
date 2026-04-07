import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import PrioritySupportBanner from "@/components/priority-support-banner"
import TrendingTopics from "@/components/trending-topics"
import SupportTopics from "@/components/support-topics"
import ContactSection from "@/components/contact-section"
import PremiumSupportCTA from "@/components/premium-support-cta"
import TwtUtilityProgram from "@/components/twt-utility-program"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PrioritySupportBanner />
      <TrendingTopics />
      <SupportTopics />
      <PremiumSupportCTA />
      <TwtUtilityProgram />
      <ContactSection />
      <Footer />
    </main>
  )
}
