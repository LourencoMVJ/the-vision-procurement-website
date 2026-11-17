interface SectionHeadingProps {
  eyebrow: string
  title: string
  text?: string
  id?: string
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  id,
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isLight = tone === 'light'
  return (
    <header className={className}>
      <p
        data-reveal
        className={`flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] ${
          isLight ? 'text-gold-400' : 'text-gold-700'
        }`}
      >
        <span aria-hidden className="h-0.5 w-7 bg-gold-500" />
        {eyebrow}
      </p>
      <h2
        id={id}
        data-reveal
        className={`mt-3 text-balance text-[clamp(1.75rem,1.2rem+1.9vw,2.5rem)] font-extrabold leading-[1.1] ${
          isLight ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          data-reveal
          className={`mt-3 max-w-2xl text-base ${isLight ? 'text-white/75' : 'text-mute'}`}
        >
          {text}
        </p>
      )}
    </header>
  )
}
