import { ChevronRight } from 'lucide-react'
import { Fragment } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/data/content'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="bg-surface py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="servicos-titulo"
          eyebrow={services.eyebrow}
          title={services.title}
          text={services.text}
        />

        <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {services.items.map(({ title, text, icon: Icon }, index) => (
            <Fragment key={title}>
              <li
                data-reveal
                className="flex gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-line transition-shadow duration-300 hover:shadow-float"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <Icon size={24} strokeWidth={1.75} aria-hidden />
                </span>
                <div>
                  <h3 className="text-base font-bold leading-snug text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{text}</p>
                </div>
              </li>
              {index < services.items.length - 1 && (
                <li aria-hidden className="hidden items-center md:flex">
                  <span className="grid size-8 place-items-center rounded-full bg-white text-ink-soft shadow-card ring-1 ring-line">
                    <ChevronRight size={16} />
                  </span>
                </li>
              )}
            </Fragment>
          ))}
        </ul>
      </div>
    </section>
  )
}
