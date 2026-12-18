import { Circled, Section, Squiggle, Split } from './chrome'
import { figures, roles } from './data'

export function Experience() {
  return (
    <Section id="experience" label="experience" className="section">
      <div className="wrap">
        <div className="exp-head">
          <p className="eyebrow" data-up>
            curriculum vitae
          </p>
          <h2 className="display big-head">
            <Split text="Experience" />
          </h2>
          <Squiggle className="head-squiggle" />
          <p style={{ marginTop: 22, maxWidth: '46ch', fontSize: 15, lineHeight: 1.8, color: 'var(--color-ink-soft)' }} data-up>
            Three teams, three domains. SaaS tools, a crypto exchange, and a hotel booking platform. All in
            production.
          </p>
        </div>

        <div className="exp-grid" style={{ marginTop: 'clamp(36px, 5vw, 72px)' }}>
          <div data-stagger>
            {roles.map((role) => (
              <article className="role" key={role.company}>
                <h3 className="role-title">{role.title}</h3>
                <span className="role-when">{role.when}</span>
                <p className="role-co" style={{ gridColumn: '1 / -1' }}>
                  <Circled>{role.company}</Circled> · {role.where}
                </p>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tech">
                  {role.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="figures" data-stagger>
            {figures.map((figure) => (
              <div key={figure.label}>
                <div className="figure-num display">{figure.value}</div>
                <div className="figure-label">{figure.label}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </Section>
  )
}
