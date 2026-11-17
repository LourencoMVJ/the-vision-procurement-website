import { useRef } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { steps } from '@/data/content'
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from '@/lib/gsap'

export function HowItWorks() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from('[data-steps-line]', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: '[data-steps-line]', start: 'top 85%', once: true },
        })
        ScrollTrigger.refresh()
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="bg-white py-16 md:py-24"
    >
      <div className="container-x">
        <SectionHeading
          id="como-funciona-titulo"
          eyebrow={steps.eyebrow}
          title={steps.title}
          text={steps.text}
        />

        <div className="relative mt-12">
          <div
            data-steps-line
            aria-hidden
            className="absolute left-[10%] right-[10%] top-[18px] hidden h-px bg-gold-500/50 md:block"
          />
          <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
            {steps.items.map(({ title, text, icon: Icon }, index) => (
              <li
                key={title}
                data-reveal
                className="flex gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
              >
                <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-gold-600 text-lg font-bold text-white ring-8 ring-white">
                  {index + 1}
                </span>
                <div className="md:mt-5">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    aria-hidden
                    className="mb-2 hidden text-ink-soft md:mx-auto md:block"
                  />
                  <h3 className="text-[0.95rem] font-bold leading-snug text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute md:mx-auto md:max-w-[12rem]">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
