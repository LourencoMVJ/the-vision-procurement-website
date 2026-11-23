import { Picture } from '@/components/ui/Picture'
import { whyUs } from '@/data/content'

const BACKDROP_WIDTHS = [1280, 2000] as const

export function WhyUs() {
  return (
    <section
      id="porque-escolher"
      aria-labelledby="porque-escolher-titulo"
      className="blend-top blend-bottom relative isolate overflow-hidden bg-[#f4ece0] pb-44 pt-16 [--blend-from:#f4ece0] [--blend-h:10rem] [--blend-to:#121212] md:pt-24 lg:pt-28"
    >
      {/* Porto ao amanhecer: o céu fica atrás do texto e os contentores/navio nos cantos. */}
      <Picture
        name="porto-parceiro"
        widths={BACKDROP_WIDTHS}
        sizes="100vw"
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[35%_100%] lg:object-bottom"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-white/55 lg:bg-transparent" />

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <header>
          <h2
            id="porque-escolher-titulo"
            data-reveal
            className="text-[clamp(1.9rem,1.2rem+1.9vw,2.6rem)] font-extrabold leading-[1.08] tracking-tight text-ink"
          >
            {whyUs.titleLead}
            <span className="block bg-gradient-to-r from-gold-700 to-gold-500 bg-clip-text text-transparent">
              {whyUs.titleAccent}
            </span>
          </h2>
          <span aria-hidden data-reveal className="mt-5 block h-1 w-16 rounded-full bg-gold-600" />
          <p data-reveal className="mt-6 max-w-md text-base leading-relaxed text-mute">
            {whyUs.text}
          </p>
        </header>

        <ul className="grid grid-cols-2 sm:grid-cols-3">
          {whyUs.items.map(({ title, image }) => (
            <li
              key={title}
              data-reveal
              className="flex flex-col items-center gap-3 rounded-lg bg-white/[0.27] p-[17px] text-center ring-1 ring-ink/10 backdrop-blur-[7px]"
            >
              <img
                src={image}
                alt=""
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
                className="size-14 object-contain drop-shadow-[0_6px_8px_rgb(90_60_10/0.25)]"
              />
              <h3 className="font-sans text-[14px] font-semibold leading-snug text-ink">{title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
