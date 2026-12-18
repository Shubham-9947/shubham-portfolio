import { Loop, Section, Squiggle, Split } from './chrome'
import { message, profile } from './data'

export function Contact() {
  return (
    <Section id="contact" label="thank you" className="section">
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <div className="avatar" data-up>
              SP
              <Loop />
            </div>
            <h2 className="display contact-title">
              <Split text="Thank you" />
            </h2>
            <Squiggle className="head-squiggle" />

            <div className="contact-links" data-up>
              <span className="label" style={{ marginBottom: 4 }}>
                Get in touch
              </span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              <span style={{ color: 'var(--color-ink-soft)' }}>{profile.place} · remote-ready</span>
            </div>

            <div className="socials" data-up>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>

          <div data-up>
            <p className="note">{message}</p>
            <p className="sign">Shubham Pal</p>
            <Squiggle className="sign-line" />
          </div>
        </div>

        <div className="footer-line">
          <span>© {profile.year} Shubham Pal</span>
          <span>Built with React, three.js and GSAP</span>
          <a href="#cover">Back to top</a>
        </div>
      </div>
    </Section>
  )
}
