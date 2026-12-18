import { Section, ShortArrow, Squiggle, Split } from './chrome'
import { skillColumns, tools } from './data'

export function Skills() {
  return (
    <Section id="skills" label="skills" className="section">
      <div className="wrap">
        <p className="eyebrow" data-up>
          my everyday tools
        </p>
        <h2 className="display big-head">
          <Split text="Skills" />
        </h2>
        <Squiggle className="head-squiggle" />

        <div className="tools" data-stagger>
          {tools.map((tool) => (
            <span className="tool" key={tool.label} style={{ background: tool.color }} title={tool.label}>
              {tool.label}
            </span>
          ))}
        </div>

        <p className="hand" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16 }} data-up>
          <ShortArrow style={{ width: 40, transform: 'rotate(-90deg)' }} />
          always trying a new one
        </p>

        <div className="skill-cols">
          <p data-up>
            I care about the layer under the UI: how a request is shaped, where a job retries, and what the logs
            say when production wakes you up. These are the tools I reach for.
          </p>
          {skillColumns.map((column) => (
            <div key={column.title} data-up>
              <h3 className="label" style={{ marginBottom: 12 }}>
                {column.title}
              </h3>
              <ul className="skill-list">
                {column.items.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                    <span>in use</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
