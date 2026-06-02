import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { OurStory } from "@/components/our-story"
import { EventDetails } from "@/components/event-details"
import { DayProgram } from "@/components/day-program"
import { LocationSection } from "@/components/location-section"
import { GallerySection } from "@/components/gallery-section"
import { RSVPSection } from "@/components/rsvp-section"
import { FAQSection } from "@/components/faq-section"
import { GiftRegistry } from "@/components/gift-registry"
import { Footer } from "@/components/footer"

export default function WeddingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <OurStory />
      <EventDetails />
      <DayProgram />
      <LocationSection />
      <GallerySection />
      <RSVPSection />
      <FAQSection />
      <GiftRegistry />
      <Footer />
    </main>
  )
}
