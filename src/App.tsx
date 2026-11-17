import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { useSmoothScrollAndReveal } from '@/hooks/useSmoothScrollAndReveal'
import { FinalCta } from '@/sections/FinalCta'
import { Hero } from '@/sections/Hero'
import { HowItWorks } from '@/sections/HowItWorks'
import { ProductCategories } from '@/sections/ProductCategories'
import { Services } from '@/sections/Services'
import { ShippingModes } from '@/sections/ShippingModes'
import { WhyUs } from '@/sections/WhyUs'

export default function App() {
  useSmoothScrollAndReveal()

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Saltar para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Services />
        <ShippingModes />
        <ProductCategories />
        <HowItWorks />
        <WhyUs />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
