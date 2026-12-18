import type { ReactNode, SVGProps } from 'react'

import { profile, techMeta } from './data'

/* ---------- hand-drawn doodles ---------- */

function merge(props: SVGProps<SVGSVGElement>) {
  const { className, ...rest } = props
  return { ...rest, className: className ? `doodle ${className}` : 'doodle' }
}

export function CurveArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 90" data-draw aria-hidden {...merge(props)}>
      <path d="M112 6C92 30 60 52 22 66" />
      <path d="M22 66l22-4M22 66l8-20" />
    </svg>
  )
}

export function ShortArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 44 24" data-draw aria-hidden {...merge(props)}>
      <path d="M2 20C12 12 26 8 40 6" />
      <path d="M40 6l-9-1M40 6l-2 9" />
    </svg>
  )
}

export function DownArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 60" data-draw aria-hidden {...merge(props)}>
      <path d="M20 2c4 14-6 28-1 46" />
      <path d="M19 48l-2 8M19 48l8-2" />
    </svg>
  )
}

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 300 18" data-draw aria-hidden {...merge(props)}>
      <path d="M3 12c40-10 78 8 120 1s78-9 116 2" />
    </svg>
  )
}

export function Ring(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 90" aria-hidden {...merge(props)}>
      <path d="M28 45C34 16 94 7 140 8c56 1 106 12 112 34 6 24-42 39-104 40C84 83 32 72 27 50c-3-14 14-26 34-33" />
    </svg>
  )
}

export function Loop(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...merge(props)}>
      <path d="M52 5C78 3 97 24 96 52c-1 26-21 44-47 43C24 94 6 74 5 50 4 25 24 7 52 5c9-1 17 1 22 5" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M12 0c1.4 6.6 4 9.2 12 12-7.8 2.6-10.6 5.4-12 12-1.4-6.6-4.2-9.4-12-12 8-2.8 10.6-5.4 12-12z" className="doodle-fill" />
    </svg>
  )
}

export function Frame(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden {...merge(props)}>
      <path d="M1 22V1h21M78 1h21v21M99 78v21H78M22 99H1V78" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* ---------- split text ---------- */

/* letters of one word, split into two rows at breakAt when a phone needs it */
export function Split({
  text,
  className,
  breakAt,
}: {
  text: string
  className?: string
  breakAt?: number
}) {
  return (
    <span className={className ? `split ${className}` : 'split'} data-split>
      {text.split(' ').map((word, i) => {
        const letters = Array.from(word)
        const rows =
          breakAt && breakAt > 0 && breakAt < letters.length
            ? [letters.slice(0, breakAt), letters.slice(breakAt)]
            : [letters]
        return (
          <span className="word" key={`${word}-${i}`}>
            <span>
              {rows.map((row, r) => (
                <span className="row" key={`row-${r}`}>
                  {row.map((letter, j) => (
                    <span className="letter" key={`${letter}-${r}-${j}`}>
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}

/* ---------- circle a word ---------- */

export function Circled({ children }: { children: ReactNode }) {
  return (
    <span className="ring-word">
      {children}
      <Loop className="word-ring" />
    </span>
  )
}

/* ---------- tech logos ---------- */

export function TechStack({ slugs, className }: { slugs: string[]; className?: string }) {
  return (
    <ul className={className ? `tech-badges ${className}` : 'tech-badges'}>
      {slugs.map((slug) => (
        <li className="tech-badge" key={slug} title={techMeta[slug] ?? slug}>
          <img className="tech-badge-icon" src={`/tech/${slug}.svg`} alt={techMeta[slug] ?? slug} />
          <span className="tech-badge-name">{techMeta[slug] ?? slug}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- top bar ---------- */

export function TopBar({ active }: { active: string }) {
  return (
    <header className="topbar">
      <div className="wrap topbar-inner">
        <span className="year">
          {profile.year}
          <span className="year-track" aria-hidden />
          <span className="year-fill" data-progress aria-hidden />
        </span>
        <a className="topbar-mid" href="#cover">
          Curriculum Vitae
        </a>
        <span className="topbar-right">
          <span className="topbar-name">{profile.name}</span>
          <span className="topbar-tag" id="section-tag">
            {active}
          </span>
        </span>
      </div>
    </header>
  )
}

/* ---------- shared bits ---------- */

export function Section({
  id,
  label,
  theme,
  className,
  children,
}: {
  id: string
  label: string
  theme?: 'dark'
  className?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      data-section
      data-label={label}
      data-theme={theme}
      className={`${theme === 'dark' ? 'dark' : ''} ${className ?? ''}`}
    >
      {children}
    </section>
  )
}
