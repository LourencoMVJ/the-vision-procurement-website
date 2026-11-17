import { ArrowRight, MessageCircle, Plane } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { hero, images, whatsappUrl } from '@/data/content'
import { gsap, NO_REDUCED_MOTION, useGSAP } from '@/lib/gsap'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const plane = useRef<HTMLSpanElement>(null)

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

        const trackEl = track.current
        const planeEl = plane.current
        if (trackEl && planeEl) {
          gsap.fromTo(
            planeEl,
            { x: 0 },
            {
              x: () => trackEl.clientWidth - planeEl.clientWidth,
              duration: 3.2,
              ease: 'power1.inOut',
              repeat: -1,
              repeatDelay: 0.8,
            },
          )
        }
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="inicio" className="relative isolate overflow-hidden bg-stone">
      <Picture
        name={images.hero}
        widths={[1024, 1672]}
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-white/85 via-white/70 to-white/30 md:bg-gradient-to-r md:from-white md:via-white/75 md:to-transparent"
      />

      <div className="container-x relative flex min-h-[640px] flex-col justify-center gap-10 pb-10 pt-32 md:min-h-[760px] md:pb-16 md:pt-40">
        <div className="max-w-[44rem]">
          <p
            data-hero
            className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-700"
          >
            <span aria-hidden className="h-0.5 w-7 bg-gold-500" />
            {hero.eyebrow}
          </p>
          <h1
            data-hero
            className="mt-4 text-balance text-[clamp(2.4rem,1.4rem+3.1vw,3.5rem)] font-extrabold leading-[1.04] text-ink"
          >
            {hero.title}
          </h1>
          <p data-hero className="mt-5 max-w-md text-base leading-relaxed text-ink-soft md:text-lg">
            {hero.text}
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <Button href="#cotacao" icon={<ArrowRight size={16} aria-hidden />}>
              {hero.primaryCta}
            </Button>
            <Button
              variant="outline"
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
          aria-label={hero.route.label}
          className="w-full max-w-sm rounded-2xl bg-ink/90 p-5 text-white shadow-float ring-1 ring-white/10 md:absolute md:bottom-12 md:right-8 md:w-80"
        >
          <p className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-400">
            <Plane size={14} aria-hidden />
            {hero.route.label}
          </p>
          <div className="mt-3 flex items-center gap-4">
            <div>
              <p className="font-display text-2xl font-extrabold leading-none">
                {hero.route.from.code}
              </p>
              <p className="mt-1 text-xs text-white/65">{hero.route.from.name}</p>
            </div>
            <div ref={track} aria-hidden className="relative h-6 flex-1">
              <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/35" />
              <span ref={plane} className="absolute left-0 top-1/2 -translate-y-1/2 text-gold-400">
                <Plane size={20} className="rotate-45 fill-current" />
              </span>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-extrabold leading-none">
                {hero.route.to.code}
              </p>
              <p className="mt-1 text-xs text-white/65">{hero.route.to.name}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
