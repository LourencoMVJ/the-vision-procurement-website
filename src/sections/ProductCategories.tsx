import { Picture } from '@/components/ui/Picture'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { products } from '@/data/content'

export function ProductCategories() {
  return (
    <section
      id="produtos"
      aria-labelledby="produtos-titulo"
      className="bg-[#e6e6e6] py-16 md:py-24"
    >
      <div className="container-x min-[1600px]:max-w-[1600px]">
        <SectionHeading id="produtos-titulo" title={products.title} text={products.text} />

        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 min-[1600px]:gap-5">
          {products.items.map(({ title, image, alt }) => (
            <li
              key={title}
              data-reveal
              className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-float"
            >
              <div className="aspect-[4/3] overflow-hidden bg-white">
                <Picture
                  name={image}
                  widths={[480, 800]}
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 46vw"
                  alt={alt}
                  width={800}
                  height={533}
                  loading="lazy"
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="px-3 py-3 text-center font-sans text-[0.8rem] font-bold min-[1600px]:text-[0.95rem] leading-snug tracking-normal text-ink">
                {title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
