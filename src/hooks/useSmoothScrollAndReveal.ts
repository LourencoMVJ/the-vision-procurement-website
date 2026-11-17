import Lenis from 'lenis'
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from '@/lib/gsap'

const NAVBAR_OFFSET = -96

/**
 * Scroll suave (Lenis) ligado ao ticker do GSAP e reveal em lote dos
 * elementos com [data-reveal]. Com prefers-reduced-motion nada é escondido.
 */
export function useSmoothScrollAndReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add(NO_REDUCED_MOTION, () => {
      const lenis = new Lenis({ anchors: { offset: NAVBAR_OFFSET } })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      gsap.set('[data-reveal]', { autoAlpha: 0, y: 32 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: 'power3.out',
            overwrite: true,
          }),
      })

      return () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
      }
    })

    return () => mm.revert()
  })
}
