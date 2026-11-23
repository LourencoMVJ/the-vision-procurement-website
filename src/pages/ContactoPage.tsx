import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { company, whatsappUrl } from '@/data/content'
import { useSmoothScrollAndReveal } from '@/hooks/useSmoothScrollAndReveal'

const contactItems = [
  { icon: Phone, label: 'Telefone', value: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: 'Morada', value: company.address, href: undefined },
]

export function ContactoPage() {
  useSmoothScrollAndReveal()

  return (
    <>
      <Navbar />
      <main id="conteudo" className="min-h-[70svh] bg-[#f3f2f1] px-5 pb-24 pt-36 md:px-8">
        <SectionHeading
          id="contacto-titulo"
          title="Fale connosco"
          text="Diga-nos o que pretende importar e respondemos com uma proposta."
          accent="connosco"
        />

        <div data-reveal className="glass-slab mx-auto mt-14 max-w-3xl px-6 py-9 md:px-10 md:py-11">
          <ul className="grid gap-7 md:grid-cols-3">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-center">
                <Icon className="size-6 text-gold-600" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-wide text-mute">{label}</span>
                {href ? (
                  <a href={href} className="break-all text-sm font-semibold text-ink transition-colors hover:text-gold-700">
                    {value}
                  </a>
                ) : (
                  <span className="text-sm font-semibold text-ink">{value}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex justify-center">
            <Button href={whatsappUrl} target="_blank" rel="noreferrer" icon={<MessageCircle size={16} aria-hidden />}>
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
