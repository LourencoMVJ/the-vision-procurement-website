import { useEffect, useState } from 'react'

/** Altura aproximada da navbar fixa: a hero "acaba" quando passa por baixo dela. */
const NAVBAR_ZONE = 96

/** `true` quando o utilizador já fez scroll para além da secção hero. */
export function useIsPastHero(heroId = 'inicio'): boolean {
  const [isPast, setIsPast] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(heroId)
    if (!hero) return

    const observer = new IntersectionObserver(([entry]) => setIsPast(!entry.isIntersecting), {
      rootMargin: `-${NAVBAR_ZONE}px 0px 0px 0px`,
    })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [heroId])

  return isPast
}
