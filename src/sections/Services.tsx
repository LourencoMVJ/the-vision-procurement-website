import { SectionHeading } from '@/components/ui/SectionHeading'
import { services } from '@/data/content'

export function Services() {
  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="bg-[#ecebea] pb-[94px] pt-[79px] md:pb-[126px] md:pt-[111px]"
    >
      <div className="container-x">
        <SectionHeading
          id="servicos-titulo"
          title={services.title}
          text={services.text}
          accent="solução"
          className="[&_p]:mt-[22px]"
        />

        <ul className="mt-[65px] grid items-stretch gap-4 md:grid-cols-3">
          {services.items.map(({ title, text, image, imageLayout }) => (
            <li key={title} data-reveal>
              <div className="relative h-full overflow-hidden rounded-2xl bg-white/50 px-6 pb-7 pt-6 backdrop-blur-[23px] [box-shadow:0_0_0_1px_#fff,0_1px_0_#f2f2f2,0_2px_0_#e7e7e7,0_3px_0_#dcdcdc,0_9px_14px_-8px_rgba(18,18,18,0.43)]">
                <img
                  src={image}
                  alt=""
                  aria-hidden
                  width={imageLayout.size}
                  height={imageLayout.size}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: imageLayout.size,
                    height: imageLayout.size,
                    right: imageLayout.right,
                    bottom: imageLayout.bottom,
                  }}
                  className="pointer-events-none absolute object-contain object-bottom-right"
                />
                <h3 className="relative text-[17px] font-bold leading-snug text-ink">{title}</h3>
                <p className="relative mt-2 pr-24 text-sm leading-relaxed text-mute">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
