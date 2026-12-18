import { useEffect, useState } from 'react'

import { Backdrop } from './portfolio/Backdrop'
import { TopBar } from './portfolio/chrome'
import { Contact } from './portfolio/Contact'
import { Cover } from './portfolio/Cover'
import { Experience } from './portfolio/Experience'
import { Hello } from './portfolio/Hello'
import { PencilTrail } from './portfolio/PencilTrail'
import { Projects } from './portfolio/Projects'
import { Skills } from './portfolio/Skills'
import { useScrollFx } from './portfolio/useScrollFx'

export function App() {
  useScrollFx()
  const [active, setActive] = useState('cover')

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'))
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const label = (entry.target as HTMLElement).dataset.label
          if (label) setActive(label)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Backdrop />
      <div className="grain" aria-hidden />
      <PencilTrail />
      <div className="page">
        <a
          href="#hello"
          style={{ position: 'absolute', left: -9999, top: 0 }}
          onFocus={(event) => {
            event.currentTarget.style.left = '12px'
            event.currentTarget.style.top = '12px'
            event.currentTarget.style.zIndex = '80'
            event.currentTarget.style.background = 'var(--color-paper)'
            event.currentTarget.style.padding = '8px 12px'
          }}
          onBlur={(event) => {
            event.currentTarget.style.left = '-9999px'
          }}
        >
          Skip to content
        </a>
        <TopBar active={active} />
        <main>
          <Cover />
          <Hello />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </>
  )
}
