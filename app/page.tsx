import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Gallery } from "@/components/gallery"
import { Process } from "@/components/process"
import { Contact, Footer } from "@/components/contact"
import { Phone } from "lucide-react"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteNav />
      <Hero />
      <Features />
      <Gallery />
      <Process />
      <Contact />
      <Footer />

      <a
        href="tel:+38766084444"
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 md:hidden"
        aria-label="Pozovite nas"
      >
        <Phone className="size-6" />
      </a>
    </main>
  )
}
