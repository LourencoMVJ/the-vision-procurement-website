import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faq } from '@/data/content'

const ROWS_PER_COLUMN = 3
const columns = [
  faq.items.slice(0, ROWS_PER_COLUMN),
  faq.items.slice(ROWS_PER_COLUMN, ROWS_PER_COLUMN * 2),
]

export function Faq() {
  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="perguntas-frequentes-titulo"
      className="bg-[#f4ece0] pb-[79px] pt-16 md:pb-[111px] md:pt-24"
    >
      <div className="container-x">
        <SectionHeading id="perguntas-frequentes-titulo" title={faq.title}
          text={faq.text}
          accent="frequentes"
          className="text-center [&_p]:mx-auto"
        />

        <div className="mt-10 grid items-start gap-3 md:grid-cols-2 md:gap-5">
          {columns.map((items, index) => (
            <div key={index} className="grid gap-3">
              {items.map(({ question, answer }) => (
                <details
                  key={question}
                  data-reveal
                  className="group rounded-2xl bg-white/50 ring-1 ring-ink/10 backdrop-blur-[12px] transition-shadow open:bg-white/70 open:shadow-card"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600 [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-gold-600 transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-mute">{answer}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
