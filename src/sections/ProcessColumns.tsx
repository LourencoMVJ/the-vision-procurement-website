import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { steps } from '@/data/content'

const CYCLE_MS = 3000

/** O dourado passa de número em número a cada 3 s; pára enquanto o rato ou o foco estão na secção. */
function useStepCycle(count: number) {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = ref.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let isVisible = false
    let isPaused = false
    let timer: number | undefined

    const stop = () => {
      window.clearInterval(timer)
      timer = undefined
    }
    const sync = () => {
      stop()
      if (!isVisible || isPaused) return
      timer = window.setInterval(() => setActive((i) => (i + 1) % count), CYCLE_MS)
    }
    const pause = () => {
      isPaused = true
      sync()
    }
    const resume = () => {
      isPaused = false
      sync()
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      sync()
    })
    observer.observe(section)
    section.addEventListener('pointerenter', pause)
    section.addEventListener('pointerleave', resume)
    section.addEventListener('focusin', pause)
    section.addEventListener('focusout', resume)

    return () => {
      observer.disconnect()
      stop()
      section.removeEventListener('pointerenter', pause)
      section.removeEventListener('pointerleave', resume)
      section.removeEventListener('focusin', pause)
      section.removeEventListener('focusout', resume)
    }
  }, [count])

  return { ref, active, setActive }
}

export function ProcessColumns() {
  const { ref, active, setActive } = useStepCycle(steps.items.length)

  return (
    <section
      ref={ref}
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="blend-bottom relative isolate overflow-hidden bg-[#f3f2f1] py-16 [--blend-to:#f4ece0] md:py-24 laptop:py-[92.5px]"
    >
      <div className="container-x">
        <header className="text-center">
          <div className="relative mx-auto w-fit max-w-full">
            <h2
              id="como-funciona-titulo"
              data-reveal
              className="text-balance text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-tight text-ink"
            >
              Um processo simples, seguro e <span className="text-gold-600">transparente</span>
            </h2>
            <span
              aria-hidden
              data-reveal
              className="absolute left-0 top-full mt-[5px] block h-[3px] w-12 rounded-full bg-gold-500"
            />
          </div>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-base text-mute">
            {steps.text}
          </p>
        </header>

        <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
          {steps.items.map(({ title, text }, index) => {
            const isActive = index === active
            return (
              <li
                key={title}
                data-reveal
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="group text-center"
              >
                {/* Numeral gigante cortado a meio: só a metade de cima fica visível */}
                <span
                  aria-hidden
                  className={`block h-[0.56em] select-none overflow-hidden text-[clamp(5.5rem,4rem+6vw,8.5rem)] font-extrabold leading-[0.85] tracking-tighter transition-colors duration-500 ${
                    isActive ? 'text-gold-500' : 'text-[#cfcdc9]'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-base font-bold text-ink">{title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-[13px] leading-relaxed text-mute">{text}</p>
              </li>
            )
          })}
        </ol>

        <div data-reveal className="mt-14 flex flex-col items-center gap-4 text-center md:mt-20">
          <p className="text-lg font-bold text-ink md:text-xl">Encomende connosco</p>
          <Button href={`${import.meta.env.BASE_URL}contacto.html`} icon={<ArrowRight size={16} aria-hidden />}>
            Pedir cotação
          </Button>
        </div>
      </div>
    </section>
  )
}
