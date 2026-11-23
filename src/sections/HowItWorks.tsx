import { useRef, type CSSProperties } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { steps } from '@/data/content'
import { useRoutePoints } from '@/hooks/useRoutePoints'
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from '@/lib/gsap'

/** Trajetória do processo: curvas Bézier suaves, de esquerda para a direita. */
const ROUTE_VIEWBOX = '0 0 1200 300'
const ROUTE_PATH =
  'M 20 190 C 220 190, 300 90, 520 105 C 740 120, 790 235, 990 215 C 1060 208, 1130 196, 1180 190'

/** Início e fim da curva, lidos da própria curva (a bolinha e o X acompanham qualquer traçado). */
function getRouteEnds(d: string) {
  const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  probe.setAttribute('d', d)
  return { start: probe.getPointAtLength(0), end: probe.getPointAtLength(probe.getTotalLength()) }
}
const ROUTE_ENDS = getRouteEnds(ROUTE_PATH)
/** Meia-largura (unidades do viewBox) do X que marca o fim da trajetória. */
const END_MARK_SIZE = 9

/** Tracejado da linha: traço e espaço, em unidades do viewBox. */
const ROUTE_DASH = '9 10'

/** Fração do comprimento da curva em que cada passo assenta (ver `steps` em content.ts). */
const PROGRESSES = steps.items.map((item) => item.progress)

/** Duração (s) em que a linha se desenha de uma ponta à outra. */
const DRAW_DURATION = 2.6
/** Quanto antes (s) de a linha chegar a um passo o marcador começa a surgir. */
const REVEAL_LEAD = 0.15

export function HowItWorks() {
  const root = useRef<HTMLElement>(null)
  const plot = useRef<HTMLDivElement>(null)
  const route = useRef<SVGPathElement>(null)
  const reveal = useRef<SVGPathElement>(null)
  const points = useRoutePoints(route, plot, PROGRESSES)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Tablet e desktop: ao chegar à secção, a linha desenha-se sozinha e os passos
      // surgem um a um, da esquerda para a direita (não depende do scroll).
      mm.add(`${NO_REDUCED_MOTION} and (min-width: 768px)`, () => {
        const line = reveal.current
        if (!line) return
        const length = line.getTotalLength()
        const markers = gsap.utils.toArray<HTMLElement>('[data-step-marker]')
        const cards = gsap.utils.toArray<HTMLElement>('[data-step-card]')

        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length })
        gsap.set([...markers, ...cards], { autoAlpha: 0 })
        gsap.set(markers, { scale: 0.8 })
        const routeStart = gsap.utils.toArray<SVGElement>('[data-route-start]')
        const routeEnd = gsap.utils.toArray<SVGElement>('[data-route-end]')
        gsap.set([...routeStart, ...routeEnd], {
          autoAlpha: 0,
          scale: 0.4,
          transformOrigin: '50% 50%',
        })
        gsap.set(cards, { y: 10 })

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: plot.current, start: 'top 75%', once: true },
        })
        timeline.to(line, { strokeDashoffset: 0, duration: DRAW_DURATION, ease: 'none' }, 0)
        timeline.to(routeStart, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, 0)
        timeline.to(
          routeEnd,
          { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' },
          DRAW_DURATION - 0.05,
        )
        steps.items.forEach(({ progress }, index) => {
          const at = Math.max(0, progress * DRAW_DURATION - REVEAL_LEAD)
          timeline
            .to(markers[index], { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, at)
            .to(cards[index], { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, at + 0.1)
        })
        ScrollTrigger.refresh()
      })

      // Mobile: timeline vertical com entrada suave de cada passo.
      mm.add(`${NO_REDUCED_MOTION} and (max-width: 767px)`, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-step-item]')
        gsap.set(items, { autoAlpha: 0, y: 24 })
        ScrollTrigger.batch(items, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power3.out',
              overwrite: true,
            }),
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="blend-top blend-bottom relative isolate bg-champagne-pearl py-16 [--blend-from:#eae4dc] [--blend-to:#f4ece0] md:py-24"
    >
      <div className="container-x">
        <SectionHeading id="como-funciona-titulo" title={steps.title} text={steps.text} />

        <div ref={plot} className="relative mt-12 md:my-44 md:aspect-[1200/300]">
          <svg
            viewBox={ROUTE_VIEWBOX}
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden size-full overflow-visible md:block"
          >
            <defs>
              {/* A linha é tracejada; a máscara é o que se "desenha" durante a animação. */}
              <mask
                id="process-route-reveal"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1200"
                height="300"
              >
                <path
                  ref={reveal}
                  d={ROUTE_PATH}
                  fill="none"
                  stroke="white"
                  strokeWidth={14}
                  strokeLinecap="round"
                />
              </mask>
            </defs>
            <path
              ref={route}
              d={ROUTE_PATH}
              fill="none"
              mask="url(#process-route-reveal)"
              strokeLinecap="round"
              strokeDasharray={ROUTE_DASH}
              strokeWidth={3}
              className="stroke-white [filter:drop-shadow(0_1px_1.5px_rgb(46_40_30/0.35))]"
            />
            <circle
              data-route-start
              cx={ROUTE_ENDS.start.x}
              cy={ROUTE_ENDS.start.y}
              r={7}
              strokeWidth={3}
              className="fill-red-800 stroke-white"
            />
            <path
              data-route-end
              d={`M ${ROUTE_ENDS.end.x - END_MARK_SIZE} ${ROUTE_ENDS.end.y - END_MARK_SIZE} L ${ROUTE_ENDS.end.x + END_MARK_SIZE} ${ROUTE_ENDS.end.y + END_MARK_SIZE} M ${ROUTE_ENDS.end.x - END_MARK_SIZE} ${ROUTE_ENDS.end.y + END_MARK_SIZE} L ${ROUTE_ENDS.end.x + END_MARK_SIZE} ${ROUTE_ENDS.end.y - END_MARK_SIZE}`}
              fill="none"
              strokeLinecap="round"
              strokeWidth={4}
              className="stroke-red-800"
            />
          </svg>

          <ol className="relative grid auto-rows-fr gap-6 py-6 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-0.5 before:bg-gold-soft/50 md:absolute md:inset-0 md:py-0 md:before:hidden md:[--ch:9.5rem] md:[--cw:10.5rem] lg:[--ch:9rem] lg:[--cw:11.5rem]">
            <li
              aria-hidden
              className="pointer-events-none absolute left-4 top-0 size-3 rounded-full bg-red-800 md:hidden"
            />
            <li
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-[15px] h-3 w-3 md:hidden"
            >
              <svg
                viewBox="0 0 12 12"
                className="size-full stroke-red-800"
                fill="none"
                strokeWidth={2.4}
                strokeLinecap="round"
              >
                <path d="M2 2 L10 10 M2 10 L10 2" />
              </svg>
            </li>
            {steps.items.map(({ title, text, progress }, index) => {
              const point = points?.[index]
              const isBelow = index % 2 === 1
              const style = {
                '--x': `${point?.x ?? progress * 100}%`,
                '--y': `${point?.y ?? 50}%`,
                '--shift': `${point?.shift ?? 0}px`,
              } as CSSProperties

              return (
                <li
                  key={title}
                  data-step-item
                  style={style}
                  className="relative min-h-[42px] pl-14 md:absolute md:left-[var(--x)] md:top-[var(--y)] md:size-[42px] md:-translate-x-1/2 md:-translate-y-1/2 md:pl-0"
                >
                  <span
                    data-step-marker
                    className="absolute left-0 top-0 z-10 grid size-[42px] place-items-center rounded-full border-[3px] border-white bg-gold-soft text-base font-bold text-white shadow-[0_5px_18px_rgb(45_35_20/0.16)]"
                  >
                    {index + 1}
                  </span>
                  <div
                    data-step-card
                    className={`relative h-full rounded-2xl bg-white/50 p-4 backdrop-blur-[23px] md:h-[var(--ch)] [box-shadow:0_0_0_1px_#fff,0_1px_0_#f2f2f2,0_2px_0_#e7e7e7,0_3px_0_#dcdcdc,0_9px_14px_-8px_rgba(18,18,18,0.43)] md:absolute md:left-[calc(50%_+_var(--shift))] md:w-[var(--cw)] md:[margin-left:calc(var(--cw)/-2)] ${
                      isBelow ? 'md:top-[calc(100%_+_14px)]' : 'md:bottom-[calc(100%_+_14px)]'
                    }`}
                  >
                    <h3 className="text-[0.95rem] font-bold leading-snug text-ink">{title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-mute">{text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
