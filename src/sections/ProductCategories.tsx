import { SectionHeading } from '@/components/ui/SectionHeading'
import { products } from '@/data/content'

export function ProductCategories() {
  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="bg-surface py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          id="produtos-titulo"
          eyebrow={products.eyebrow}
          title={products.title}
          text={products.text}
        />

        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {products.items.map(({ title, icon: Icon }) => (
            <li
              key={title}
              data-reveal
              className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-float"
            >
              <div className="grid aspect-[4/3] place-items-center bg-gradient-to-br from-stone to-[#dcd9d1]">
                <Icon
                  size={46}
                  strokeWidth={1.25}
                  aria-hidden
                  className="text-ink/70 transition-colors duration-300 group-hover:text-gold-600"
                />
              </div>
              <h3 className="px-3 py-3 text-center font-sans text-[0.8rem] font-bold leading-snug tracking-normal text-ink">
                {title}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
