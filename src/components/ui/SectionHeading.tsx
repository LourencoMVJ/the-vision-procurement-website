interface SectionHeadingProps {
  title: string
  text?: string
  id?: string
  tone?: 'dark' | 'light'
  className?: string
  /** Palavra do título que fica a dourado. */
  accent?: string
}

function renderTitle(title: string, accent?: string) {
  const start = accent ? title.indexOf(accent) : -1
  if (!accent || start < 0) return title
  return (
    <>
      {title.slice(0, start)}
      <span className="text-gold-600">{accent}</span>
      {title.slice(start + accent.length)}
    </>
  )
}

export function SectionHeading({
  title,
  text,
  id,
  tone = 'dark',
  className = '',
  accent,
}: SectionHeadingProps) {
  const isLight = tone === 'light'
  return (
    <header className={`text-center ${className}`}>
      {/* A linha dourada fica no canto inferior esquerdo do título, sem mexer no espaçamento */}
      <div className="relative mx-auto w-fit max-w-full">
        <h2
          id={id}
          data-reveal
          className={`text-balance text-[clamp(1.75rem,1.2rem+1.9vw,2.5rem)] font-extrabold leading-[1.1] ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          {renderTitle(title, accent)}
        </h2>
        <span
          aria-hidden
          data-reveal
          className="absolute left-0 top-full mt-[5px] block h-[3px] w-12 rounded-full bg-gold-500"
        />
      </div>
      {text && (
        <p
          data-reveal
          className={`mx-auto mt-3 max-w-2xl text-base ${isLight ? 'text-white/75' : 'text-mute'}`}
        >
          {text}
        </p>
      )}
    </header>
  )
}
