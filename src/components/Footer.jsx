import { profile, socials } from '../data/profile'

export default function Footer() {
  return (
    <footer className="page-x bg-ink py-10 text-muted-dark">
      <div className="mx-auto flex max-w-page flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-marker font-display text-sm font-bold text-ink" aria-hidden="true">
            F
          </span>
          <span className="text-sm">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>

        <ul className="flex list-none flex-wrap justify-center gap-x-6 gap-y-2">
          {socials.map((s) => {
            const external = s.label !== 'Email'
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-muted-dark no-underline transition-colors hover:text-paper"
                >
                  {s.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
