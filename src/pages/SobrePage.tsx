import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { useSmoothScrollAndReveal } from '@/hooks/useSmoothScrollAndReveal'
import { WhyUs } from '@/sections/WhyUs'

/** Página "Sobre Nós": por agora reaproveita a secção "O seu parceiro estratégico de confiança". */
export function SobrePage() {
  useSmoothScrollAndReveal()

  return (
    <>
      <Navbar />
      <main id="conteudo" className="bg-[#f4ece0] pt-16 md:pt-20">
        <WhyUs />
      </main>
      <Footer />
    </>
  )
}
