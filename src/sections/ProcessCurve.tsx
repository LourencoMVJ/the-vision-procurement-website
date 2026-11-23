import type { CSSProperties } from 'react'
import '@/styles/process-curve.css'
import { steps } from '@/data/content'

const RAIL_PATH = 'M452 60 C692 60 877 235 877 467 C877 655 702 875 452 880'

/** Posições na curva (percentagem da composição 1300x940) e ajuste fino do texto, vindos do laboratório. */
const STOPS = [
  { x: 34.769, y: 6.383, textShift: 13 },
  { x: 60.839, y: 23.01, textShift: 0 },
  { x: 67.461, y: 49.459, textShift: 0 },
  { x: 60.997, y: 74.571, textShift: 0 },
  { x: 34.769, y: 93.617, textShift: 0 },
] as const

const ICON_PATHS = [
  'M4 7 12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4m-8 4v10',
  'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm5.5 12 5 5',
  'M6 2h8l5 5v15H6V2zm8 0v6h5M9 14l2 2 4-4',
  'M3 14h18l-2 5H5l-2-5zm3-7h12v7H6V7zm4-4h4v4h-4M2 22c2-2 4 2 6 0s4 2 6 0 4 2 8 0',
  'M12 21s7-5.7 7-12A7 7 0 0 0 5 9c0 6.3 7 12 7 12zm-3-12 2 2 4-4',
]

export function ProcessCurve() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="pc blend-bottom px-5 pb-16 pt-16 [--blend-to:#f4ece0] md:px-8 md:pb-24 md:pt-24"
    >
      <div data-reveal className="pc-journey">
        <div className="pc-disc" aria-hidden />
        <svg className="pc-svg pc-arcs" viewBox="0 0 1300 940" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="pc-arc-top" x1="0" x2="1">
              <stop offset="0" stopColor="#bd9d65" />
              <stop offset="1" stopColor="#f1e3bd" />
            </linearGradient>
            <linearGradient id="pc-arc-bottom" x1="0" x2="1">
              <stop offset="0" stopColor="#a58650" />
              <stop offset="1" stopColor="#bd9d65" />
            </linearGradient>
          </defs>
          <path
            d="M-65.7 355.1 A336 336 0 0 1 163 145.4"
            fill="none"
            stroke="url(#pc-arc-top)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M-65.7 584.9 A336 336 0 0 0 163 794.6"
            fill="none"
            stroke="url(#pc-arc-bottom)"
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>
        <svg className="pc-svg pc-rail" viewBox="0 0 1300 940" preserveAspectRatio="none" aria-hidden>
          <path className="pc-rail-edge" d={RAIL_PATH} />
          <path className="pc-rail-cutout" d={RAIL_PATH} />
        </svg>

        <div className="pc-intro">
          <h2 id="como-funciona-titulo">
            Um processo <em>simples, seguro</em> e transparente
          </h2>
          <span className="pc-line" aria-hidden />
          <p>{steps.text}</p>
        </div>

        <ol className="pc-list" aria-label="Etapas do processo">
          {steps.items.map(({ title, text }, i) => (
            <li
              key={title}
              className="pc-ms"
              style={
                {
                  '--x': `${STOPS[i].x}%`,
                  '--y': `${STOPS[i].y}%`,
                  '--ox': `${STOPS[i].textShift}px`,
                } as CSSProperties
              }
            >
              <span className="pc-marker">{String(i + 1).padStart(2, '0')}</span>
              <span className="pc-leader" aria-hidden />
              <div className="pc-info">
                <div className="pc-info-top">
                  <svg className="pc-icon" viewBox="0 0 24 24" aria-hidden>
                    <path d={ICON_PATHS[i]} />
                  </svg>
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
