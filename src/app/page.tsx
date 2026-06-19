import { HeroSection } from "@/components/sections/HeroSection"
import { WhyChooseUs } from "@/components/sections/WhyChooseUs"
import { ServicesPreview } from "@/components/sections/ServicesPreview"
import { AboutDoctor } from "@/components/sections/AboutDoctor"
import { TestimonialsSection } from "@/components/sections/TestimonialsSection"
import { AppointmentCTA } from "@/components/sections/AppointmentCTA"
import { MapSection } from "@/components/sections/MapSection"
import { FAQSection } from "@/components/sections/FAQSection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseUs />
      <ServicesPreview />
      <AboutDoctor />
      <TestimonialsSection />
      <AppointmentCTA />
      <MapSection />
      <FAQSection />
    </>
  )
}
