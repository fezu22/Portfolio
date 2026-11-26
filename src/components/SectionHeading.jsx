// `index` renders as a ledger-style section number, e.g. "01 / About".
export default function SectionHeading({ index, eyebrow, lines, id, dark = false, className = '' }) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`} data-reveal>
      <p className={`eyebrow mb-5 flex items-center gap-3 ${dark ? 'text-muted-dark' : 'text-muted'}`}>
        {index && <span className={dark ? 'text-cobalt-soft' : 'text-cobalt'}>{index}</span>}
        <span className={`h-px w-8 ${dark ? 'bg-white/25' : 'bg-ink/25'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`font-display font-bold tracking-[-0.03em] leading-[1.02] text-[clamp(2rem,5vw,3.5rem)] ${
          dark ? 'text-paper' : 'text-ink'
        }`}
      >
        {lines.map((line, i) => (
          <span key={i} className={`block ${i > 0 ? (dark ? 'text-muted-dark' : 'text-muted') : ''}`}>
            {line}
          </span>
        ))}
      </h2>
    </div>
  )
}
