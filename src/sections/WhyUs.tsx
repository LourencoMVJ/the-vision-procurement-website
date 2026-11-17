import { SectionHeading } from '@/components/ui/SectionHeading'
import { whyUs } from '@/data/content'

export function WhyUs() {
  return (
    <section
      id="porque-escolher"
      aria-labelledby="porque-escolher-titulo"
      className="bg-surface py-16 md:py-24"
    >
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <SectionHeading
            id="porque-escolher-titulo"
            eyebrow={whyUs.eyebrow}
            title={whyUs.title}
            text={whyUs.text}
          />
        </div>

        <ul className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3">
          {whyUs.items.map(({ title, icon: Icon }) => (
            <li
              key={title}
              data-reveal
              className="group flex flex-col items-center gap-3 border-b border-r border-line bg-white px-4 py-7 text-center transition-colors duration-300 hover:bg-gold-100"
            >
              <Icon
                size={30}
                strokeWidth={1.5}
                aria-hidden
                className="text-ink-soft transition-colors group-hover:text-gold-700"
              />
              <h3 className="font-sans text-[0.82rem] font-semibold leading-snug tracking-normal text-ink">
                {title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
