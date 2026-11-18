interface SectionHeadingProps {
  title: string
  text?: string
  id?: string
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({
  title,
  text,
  id,
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const isLight = tone === 'light'
  return (
    <header className={className}>
      <h2
        id={id}
        data-reveal
        className={`text-balance text-[clamp(1.75rem,1.2rem+1.9vw,2.5rem)] font-extrabold leading-[1.1] ${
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
