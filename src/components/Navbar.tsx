import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import logo from '@/assets/img/logo.png'
import { Button } from '@/components/ui/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { navigation, type NavLink } from '@/data/content'

const SECTION_IDS = [
  'inicio',
  'servicos',
  'modalidades',
  'produtos',
  'como-funciona',
  'porque-escolher',
  'cotacao',
  'contacto',
] as const

/** Secções sem item próprio no menu herdam o destaque da secção relacionada. */
const ACTIVE_ALIAS: Record<string, string> = { modalidades: 'servicos', cotacao: 'contacto' }

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const activeKey = ACTIVE_ALIAS[active] ?? active

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl bg-white px-4 py-2.5 shadow-float ring-1 ring-black/5 md:px-6">
        <a
          href="#inicio"
          aria-label="The Vision Procurement, ir para o início"
          className="shrink-0"
        >
          <img
            src={logo}
            alt="The Vision Procurement"
            width={150}
            height={50}
            className="h-9 w-auto md:h-10"
          />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigation.links.map((link: NavLink) => {
              const isActive = link.href === `#${activeKey}`
              return (
                <li key={link.label} className="group relative">
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative flex items-center gap-1 py-2 text-[0.8rem] font-semibold transition-colors hover:text-gold-700 ${
                      isActive ? 'text-ink' : 'text-ink-soft'
                    }`}
                  >
                    {link.label}
                    {link.children && <ChevronDown size={14} aria-hidden />}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-gold-500 transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                  {link.children && (
                    <ul className="invisible absolute left-1/2 top-full min-w-52 -translate-x-1/2 translate-y-2 rounded-xl bg-white p-2 opacity-0 shadow-float ring-1 ring-black/5 transition duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="block rounded-lg px-3 py-2 text-sm font-medium text-ink-soft hover:bg-gold-100 hover:text-ink"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button
              href={navigation.cta.href}
              icon={<ArrowRight size={16} aria-hidden />}
              className="px-5 py-2.5"
            >
              {navigation.cta.label}
            </Button>
          </div>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setIsOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
          >
            {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav
          id="menu-mobile"
          aria-label="Menu móvel"
          className="mx-auto mt-2 max-w-[1200px] rounded-2xl bg-white p-3 shadow-float ring-1 ring-black/5 lg:hidden"
        >
          <ul>
            {navigation.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-ink hover:bg-gold-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={navigation.cta.href}
            onClick={closeMenu}
            icon={<ArrowRight size={16} aria-hidden />}
            className="mt-2 w-full"
          >
            {navigation.cta.label}
          </Button>
        </nav>
      )}
    </header>
  )
}
