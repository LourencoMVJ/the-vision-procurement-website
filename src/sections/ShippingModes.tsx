import { ChevronRight } from 'lucide-react'
import { Picture } from '@/components/ui/Picture'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { modes } from '@/data/content'

export function ShippingModes() {
  return (
    <section
      id="modalidades"
      aria-labelledby="modalidades-titulo"
      className="blend-top blend-bottom relative isolate bg-soft-silver py-16 [--blend-from:#ecebea] [--blend-to:#e6e6e6] md:py-24"
    >
      <div className="container-x">
        <SectionHeading
          id="modalidades-titulo"
          title={modes.title}
          text={modes.text}
          accent="transporte"
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {modes.items.map(({ title, text, image, alt }) => (
            <li
              key={title}
              data-reveal
              className="group relative isolate flex min-h-80 cursor-pointer flex-col justify-end overflow-hidden rounded-3xl bg-ink text-white shadow-card"
            >
              <Picture
                name={image}
                widths={[640, 1080]}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={alt}
                width={1080}
                height={720}
                loading="lazy"
                className="absolute inset-0 -z-20 size-full object-cover brightness-120 transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden
                className={`absolute inset-0 -z-10 bg-gradient-to-t ${
                  title === 'Aéreo'
                    ? 'from-black/80 via-black/35 to-black/5'
                    : 'from-black/70 via-black/30 to-black/5'
                }`}
              />
              <div className="flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="text-2xl font-extrabold">{title}</h3>
                  <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-white/80">{text}</p>
                </div>
                <a
                  href={`${import.meta.env.BASE_URL}contacto.html`}
                  aria-label={`Pedir cotação para transporte ${title.toLowerCase()}`}
                  className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white/20 ring-1 ring-white/40 transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-gold-500 hover:text-ink"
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
