import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import logo from '@/assets/img/logo.png'
import { Button } from '@/components/ui/Button'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useIsPastHero } from '@/hooks/useIsPastHero'
import { isCurrentPage, isHomePage, resolveHref } from '@/lib/links'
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
  const isPastHero = useIsPastHero()
  const isSolid = isPastHero || isOpen || !isHomePage()
  const reduceMotion = useReducedMotion()

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4 md:px-6">
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-2xl px-4 py-2.5 ring-1 transition-[background-color,box-shadow,backdrop-filter] duration-300 md:px-6 ${
          isSolid
            ? 'bg-white shadow-float ring-black/5'
            : 'bg-white/45 shadow-[0_10px_34px_-14px_rgb(0_0_0/0.35)] ring-white/50 backdrop-blur-md'
        }`}
      >
        <a
          href={resolveHref('#inicio')}
          aria-label="The Vision Procurement, ir para o início"
          className="shrink-0"
        >
          <img
            src={logo}
            alt="The Vision Procurement"
            width={150}
            height={50}
            className="h-9 w-auto md:h-10 laptop:h-9"
          />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7">
            {navigation.links.map((link: NavLink) => {
              const isActive = isHomePage() ? link.href === `#${activeKey}` : isCurrentPage(link.href)
              return (
                <li key={link.label} className="group relative">
                  <a
                    href={resolveHref(link.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative flex items-center gap-1 whitespace-nowrap py-2 text-[0.8rem] font-semibold transition-colors hover:text-gold-700 ${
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
                            href={resolveHref(child.href)}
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
              href={resolveHref(navigation.cta.href)}
              icon={<ArrowRight size={16} aria-hidden />}
              className="px-5 py-2.5 laptop:px-4 laptop:py-2 laptop:text-[0.8rem]"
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

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="menu-mobile"
            aria-label="Menu móvel"
            initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-[1200px] overflow-y-auto rounded-2xl bg-white p-3 shadow-float ring-1 ring-black/5 lg:hidden"
          >
            <ul>
              {navigation.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={resolveHref(link.href)}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-3 text-base font-semibold text-ink hover:bg-gold-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button
              href={resolveHref(navigation.cta.href)}
              onClick={closeMenu}
              icon={<ArrowRight size={16} aria-hidden />}
              className="mt-2 w-full"
            >
              {navigation.cta.label}
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
