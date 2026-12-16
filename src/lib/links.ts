/** Prefixo do site (ex.: /the-vision-procurement-website/ no GitHub Pages; / em desenvolvimento). */
const BASE: string = import.meta.env.BASE_URL

/** Caminho absoluto de uma página do site, respeitando o prefixo. */
export const pageHref = (file: string): string => `${BASE}${file}`

/** `true` na página inicial; as outras páginas (sobre, contacto) têm o seu próprio ficheiro HTML. */
export const isHomePage = (): boolean => [BASE, `${BASE}index.html`].includes(window.location.pathname)

/** Fora da página inicial, as âncoras (#servicos) passam a apontar para a página inicial (/#servicos). */
export function resolveHref(href: string): string {
  return href.startsWith('#') && !isHomePage() ? `${BASE}${href}` : href
}

export const isCurrentPage = (href: string): boolean => !href.startsWith('#') && window.location.pathname === href
