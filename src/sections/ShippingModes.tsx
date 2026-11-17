import { ChevronRight } from 'lucide-react'
import { Picture } from '@/components/ui/Picture'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { modes } from '@/data/content'

export function ShippingModes() {
  return (
    <section
      id="modalidades"
      aria-labelledby="modalidades-titulo"
      className="bg-white py-16 md:py-24"
    >
      <div className="container-x">
        <SectionHeading
          id="modalidades-titulo"
          eyebrow={modes.eyebrow}
          title={modes.title}
          text={modes.text}
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {modes.items.map(({ title, text, icon: Icon, image, alt }) => (
            <li
              key={title}
              data-reveal
              className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl bg-ink text-white shadow-card"
            >
              <Picture
                name={image}
                widths={[640, 1080]}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={alt}
                width={1080}
                height={720}
                loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/5"
              />
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="flex items-center gap-2.5 text-2xl font-extrabold">
                    <Icon size={26} strokeWidth={1.75} aria-hidden />
                    {title}
                  </h3>
                  <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-white/80">{text}</p>
                </div>
                <a
                  href="#cotacao"
                  aria-label={`Pedir cotação para transporte ${title.toLowerCase()}`}
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-white/20 ring-1 ring-white/40 transition-colors hover:bg-gold-500 hover:text-ink"
                >
                  <ChevronRight size={18} aria-hidden />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
