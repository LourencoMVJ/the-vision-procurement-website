import { useLayoutEffect, useState, type RefObject } from 'react'

export interface RoutePoint {
  /** Posição horizontal no SVG, em % da largura do viewBox. */
  x: number
  /** Posição vertical no SVG, em % da altura do viewBox. */
  y: number
  /** Deslocamento horizontal (px) que mantém o cartão dentro do contentor. */
  shift: number
}

/**
 * Posiciona pontos ao longo de um `<path>` SVG. Cada `progress` (0 a 1) é a
 * fração do comprimento da curva, por isso, se o traçado mudar, os pontos
 * seguem-no sem alterar mais nada. Recalcula quando o contentor muda de tamanho.
 */
export function useRoutePoints(
  pathRef: RefObject<SVGPathElement | null>,
  plotRef: RefObject<HTMLElement | null>,
  progresses: readonly number[],
): RoutePoint[] | null {
  const [points, setPoints] = useState<RoutePoint[] | null>(null)

  useLayoutEffect(() => {
    const path = pathRef.current
    const plot = plotRef.current
    const svg = path?.ownerSVGElement
    if (!path || !plot || !svg) return

    const compute = () => {
      const box = svg.viewBox.baseVal
      const total = path.getTotalLength()
      const width = plot.clientWidth
      const cardHalf = (plot.querySelector<HTMLElement>('[data-step-card]')?.offsetWidth ?? 0) / 2

      setPoints(
        progresses.map((progress) => {
          const point = path.getPointAtLength(total * progress)
          const x = ((point.x - box.x) / box.width) * 100
          const y = ((point.y - box.y) / box.height) * 100
          const px = (x / 100) * width
          const shift = px - cardHalf < 0 ? cardHalf - px : Math.min(0, width - (px + cardHalf))
          return { x, y, shift }
        }),
      )
    }

    compute()
    const observer = new ResizeObserver(compute)
    observer.observe(plot)
    return () => observer.disconnect()
  }, [pathRef, plotRef, progresses])

  return points
}
