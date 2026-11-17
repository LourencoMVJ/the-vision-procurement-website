import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Picture } from '@/components/ui/Picture'
import { finalCta, images, whatsappUrl } from '@/data/content'

export function FinalCta() {
  return (
    <section
      id="cotacao"
      aria-labelledby="cotacao-titulo"
      className="relative isolate overflow-hidden bg-ink py-20 text-center text-white md:py-28"
    >
      <Picture
        name={images.cta}
        widths={[1280, 1920]}
        sizes="100vw"
        alt=""
        width={1920}
        height={640}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/75" />

      <div className="container-x">
        <h2
          id="cotacao-titulo"
          data-reveal
          className="mx-auto max-w-2xl text-balance text-[clamp(1.75rem,1.1rem+2.4vw,2.75rem)] font-extrabold leading-[1.1]"
        >
          {finalCta.title}
        </h2>
        <p data-reveal className="mx-auto mt-4 max-w-xl text-white/75">
          {finalCta.text}
        </p>
        <div data-reveal className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<ArrowRight size={16} aria-hidden />}
          >
            {finalCta.primary}
          </Button>
          <Button
            variant="outline-light"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<MessageCircle size={16} aria-hidden />}
          >
            {finalCta.secondary}
          </Button>
        </div>
      </div>
    </section>
  )
}
