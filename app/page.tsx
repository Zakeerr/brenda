import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Results } from '@/components/results'
import { Platform } from '@/components/platform'
import { Pricing } from '@/components/pricing'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { WhatsappFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <main className="scroll-smooth">
      <Navbar />
      <Hero />
      <About />
      <Results />
      <Platform />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsappFloat />
    </main>
  )
}
