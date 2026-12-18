import type { CSSProperties } from 'react'

import { Circled, Section, ShortArrow, Squiggle, Split, TechStack } from './chrome'
import { details, projects } from './data'
import { BookingMock, DashboardMock, TradeMock } from './Mocks'

function ProjectDeck() {
  return (
    <Section id="projects" label="projects" theme="dark" className="section">
      <div className="wrap">
        <div className="proj-head">
          <div>
            <p className="eyebrow" data-up>
              selected work · 2019 — 2026
            </p>
            <h2 className="display big-head">
              <Split text="Projects" />
            </h2>
            <Squiggle className="head-squiggle" />
          </div>
          <p className="hand" style={{ maxWidth: 220, fontSize: 'clamp(15px, 1.5vw, 20px)', textAlign: 'right' }} data-up>
            five builds, five different problems
          </p>
        </div>

        <div className="deck" data-deck>
          {projects.map((project, index) => (
            <a className="slot" key={project.id} href={`#${project.id}`} aria-label={`${project.name} details`}>
              <span className="slot-tag hand">
                <ShortArrow style={{ width: 22, transform: 'rotate(-70deg)' }} />
                {project.kicker}
              </span>
              <div className="phone">
                <div
                  className="phone-screen"
                  style={{ '--pa': project.from, '--pb': project.to, '--accent': project.accent } as CSSProperties}
                >
                  <img className="phone-photo" src={project.photo} alt={`${project.name} app preview`} loading="lazy" decoding="async" />
                  <span className="phone-shade" />
                  <span className="phone-notch" />
                  <TechStack slugs={project.tech} className="phone-tech" />
                  <span className="phone-kicker">{project.kicker}</span>
                  <span className="phone-title display">{project.name}</span>
                  <span className="phone-sub">{project.tagline}</span>
                  <span className="phone-cta">{project.cta}</span>
                </div>
              </div>
              <span className="slot-foot">
                <b>{String(index + 1).padStart(2, '0')}</b>
                {project.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}

function DetailRow({ detail }: { detail: (typeof details)[number] }) {
  return (
    <section id={detail.id} className={`detail section ${detail.dark ? 'dark' : ''}`} data-section data-label="work">
      <div className="wrap detail-grid">
        <div className="detail-copy" style={{ order: detail.flip ? 2 : 1 }}>
          <p className="eyebrow" data-up>
            {detail.index} — {detail.meta}
          </p>
          <h3 className="display detail-title">
            <Circled>
              <Split text={detail.name} />
            </Circled>
          </h3>
          <Squiggle className="head-squiggle" style={{ width: 'clamp(120px, 18vw, 240px)' }} />
          <p data-up>{detail.copy}</p>

          <div className="challenge" data-up>
            <span className="hand">my challenge:</span>
            <span className="challenge-box">{detail.challenge}</span>
          </div>

          <div data-up>
            <TechStack slugs={detail.tech} className="detail-tech" />
          </div>

          <div className="detail-stats" data-stagger>
            {detail.stats.map((stat) => (
              <div className="detail-stat" key={stat.label}>
                <div className="figure-num display">{stat.value}</div>
                <div className="figure-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="detail-mock" style={{ order: detail.flip ? 1 : 2 }} data-parallax="0.04">
          {detail.mock === 'dashboard' && <DashboardMock />}
          {detail.mock === 'trade' && <TradeMock />}
          {detail.mock === 'booking' && <BookingMock />}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <>
      <ProjectDeck />
      {details.map((detail) => (
        <DetailRow detail={detail} key={detail.id} />
      ))}
    </>
  )
}
