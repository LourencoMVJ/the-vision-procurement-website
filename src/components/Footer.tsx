import { Mail, MapPin, Phone } from 'lucide-react'
import logoLight from '@/assets/img/logo-light.png'
import { company, navigation } from '@/data/content'
import { resolveHref } from '@/lib/links'

const contactItems = [
  { icon: Phone, label: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: company.address, href: undefined },
]

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer id="contacto" className="bg-ink text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1.2fr] lg:py-16">
        <div>
          <img
            src={logoLight}
            alt="The Vision Procurement"
            width={170}
            height={57}
            className="h-11 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">{company.tagline}</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-sm font-bold text-white">Navegação</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/70">
            {navigation.links.map((link) => (
              <li key={link.label}>
                <a href={resolveHref(link.href)} className="transition-colors hover:text-gold-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold text-white">Contacto</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            {contactItems.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-start gap-3">
                <Icon size={16} aria-hidden className="mt-0.5 shrink-0 text-gold-400" />
                {href ? (
                  <a href={href} className="break-all transition-colors hover:text-gold-400">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>

          {company.socials.length > 0 && (
            <div className="mt-6">
              <h2 className="font-display text-sm font-bold text-white">Siga-nos</h2>
              <ul className="mt-3 flex gap-2">
                {company.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid size-9 place-items-center rounded-lg border border-white/20 text-xs font-bold hover:bg-white hover:text-ink"
                    >
                      {social.short}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} The Vision Procurement. Todos os direitos reservados.</p>
          <p>
            Powered by <span className="font-semibold text-white/70">LOMAVI Industrie,SU,LDA</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
