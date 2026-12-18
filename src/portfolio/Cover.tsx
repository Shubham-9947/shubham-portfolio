import { CurveArrow, Ring, Section, ShortArrow, Sparkle, Split } from './chrome'
import { profile } from './data'

// faces of the small 3D shapes around the cover word (phones only)
const cubeFaces = Array.from({ length: 6 }, (_, i) => <i key={i} />)
const ringFaces = Array.from({ length: 3 }, (_, i) => <i key={i} />)

export function Cover() {
  return (
    <Section id="cover" label="cover" className="cover">
      <div className="wrap">
        <div className="cover-stage">
          <Sparkle className="annot annot-spark" data-spin />

          <h1 className="display cover-word">
            <Split text="Portfolio" breakAt={4} />
          </h1>

          <div className="annot annot-name">
            <span className="hand">{profile.name}</span>
            <CurveArrow />
          </div>

          <div className="annot annot-role">
            <span className="pill">{profile.role}</span>
            <Ring className="pill-ring" />
          </div>

          <div className="annot annot-stack">
            <span className="hand">seven years of APIs, queues and logs</span>
            <ShortArrow style={{ display: 'block', width: 34, marginTop: 6, transform: 'rotate(-90deg)' }} />
          </div>
        </div>

        <div className="cover-orbs" aria-hidden>
          <span className="orb orb-cube front o1">{cubeFaces}</span>
          <span className="orb orb-ring front o2">{ringFaces}</span>
          <span className="orb orb-cube front o3">{cubeFaces}</span>
          <span className="orb orb-ring back o4">{ringFaces}</span>
        </div>

        <div className="cover-foot">
          <span className="label">
            {profile.place} — {profile.year}
          </span>
          <span className="label">Open to remote roles</span>
        </div>
      </div>
    </Section>
  )
}
