import { ArrowRight, ChevronDown, MessageCircle, Plane } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { hero, images, whatsappUrl } from '@/data/content'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '@/lib/gsap'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const plane = useRef<HTMLSpanElement>(null)
  const arrow = useRef<HTMLAnchorElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.from('[data-hero]', {
          autoAlpha: 0,
          y: 28,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.1,
        })

        // Seta "descer": vai e volta suavemente, a convidar ao scroll
        const arrowEl = arrow.current
        if (arrowEl) {
          gsap.to(arrowEl, { y: 8, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
        }

        const trackEl = track.current
        const planeEl = plane.current
        if (trackEl && planeEl) {
          // O avião parte da China e desacelera até parar a meio do trajeto
          // (a posição final é o centro, definida em CSS; sem animação fica já no centro).
          gsap.from(planeEl, {
            x: () => -(trackEl.clientWidth - planeEl.clientWidth) / 2,
            duration: 5,
            delay: 1.2,
            ease: 'power2.out',
          })
        }
      })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="inicio"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-stone"
    >
      <Picture
        name={images.hero}
        widths={[1024, 1672]}
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-[72%_center] md:object-[70%_center]"
      />

      <div className="container-x relative flex flex-1 flex-col justify-center gap-8 pb-10 pt-28 lg:pb-16 lg:pt-32 laptop:pb-12 laptop:pt-28 laptop:[zoom:0.9]">
        <div className="max-w-[44rem]">
          <h1
            data-hero
            className="text-balance text-[clamp(2.4rem,1.4rem+3.1vw,3.5rem)] font-extrabold leading-[1.04] text-ink laptop:text-[2.5rem]"
          >
            {hero.title}
          </h1>
          <p
            data-hero
            className="mt-5 max-w-md text-base leading-relaxed text-ink-soft md:text-lg laptop:mt-4 laptop:max-w-[min(22rem,32vw)] laptop:text-[0.95rem]"
          >
            {hero.text}
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3 laptop:mt-6">
            <Button
              href={`${import.meta.env.BASE_URL}contacto.html`}
              icon={<ArrowRight size={16} aria-hidden />}
              className="laptop:px-5 laptop:py-2.5 laptop:text-[0.82rem]"
            >
              {hero.primaryCta}
            </Button>
            <Button
              variant="outline"
              className="laptop:px-5 laptop:py-2.5 laptop:text-[0.82rem]"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<MessageCircle size={16} aria-hidden />}
            >
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <aside
          data-hero
          aria-label={hero.route.ariaLabel}
          className="group w-full max-w-sm lg:absolute lg:bottom-10 lg:right-8 lg:w-80 laptop:bottom-8 laptop:w-72"
        >
          <div className="rounded-2xl bg-white/45 p-5 text-ink shadow-[0_10px_34px_-14px_rgb(0_0_0/0.35)] ring-1 ring-white/50 backdrop-blur-md transition-[translate] duration-300 ease-out group-hover:-translate-y-1 laptop:p-4">
            <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-700">
              <Plane size={14} aria-hidden />
              {hero.route.label}
            </p>
            <div className="mt-3 flex items-center gap-4">
              <div>
                <p className="font-display text-2xl font-extrabold leading-none laptop:text-xl">
                  {hero.route.from.code}
                </p>
                <p className="mt-1 text-xs text-mute">{hero.route.from.name}</p>
              </div>
              <div ref={track} aria-hidden className="relative h-6 flex-1">
                <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-ink/30" />
                <span
                  ref={plane}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-600"
                >
                  <Plane size={20} className="rotate-45 fill-current" />
                </span>
              </div>
              <div className="text-right">
                <p className="font-display text-2xl font-extrabold leading-none laptop:text-xl">
                  {hero.route.to.code}
                </p>
                <p className="mt-1 text-xs text-mute">{hero.route.to.name}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <a
        ref={arrow}
        href="#servicos"
        aria-label="Descer para o conteúdo"
        className="absolute bottom-6 left-1/2 z-10 hidden size-11 -translate-x-1/2 place-items-center rounded-full bg-ink/35 text-white ring-1 ring-white/50 backdrop-blur-md transition-colors hover:bg-ink/60 md:grid laptop:bottom-5"
      >
        <ChevronDown size={20} aria-hidden />
      </a>
    </section>
  )
}
