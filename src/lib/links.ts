/** `true` na página inicial; as outras páginas (sobre, contacto) têm o seu próprio ficheiro HTML. */
export const isHomePage = (): boolean => ['/', '/index.html'].includes(window.location.pathname)

/** Fora da página inicial, as âncoras (#servicos) passam a apontar para a página inicial (/#servicos). */
export function resolveHref(href: string): string {
  return href.startsWith('#') && !isHomePage() ? `/${href}` : href
}

export const isCurrentPage = (href: string): boolean => !href.startsWith('#') && window.location.pathname === href
