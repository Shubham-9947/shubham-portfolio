import { Frame, Section, ShortArrow, Squiggle, Split } from './chrome'

export function Hello() {
  return (
    <Section id="hello" label="hello" className="section">
      <div className="wrap hello-grid">
        <div className="portrait-wrap" data-up>
          <div className="portrait">
            <img className="portrait-img" src="/portrait.webp" alt="Shubham Pal, beside a car in Lucknow" />
            <span className="portrait-caption">Shubham Pal · Lucknow</span>
          </div>
          <Frame className="portrait-frame" />

          <span className="annot-side a-tl hand">
            API-first
            <ShortArrow style={{ transform: 'rotate(150deg)' }} />
          </span>
          <span className="annot-side a-tr hand">
            <ShortArrow style={{ transform: 'rotate(30deg)' }} />
            detail-oriented
          </span>
          <span className="annot-side a-l hand">
            calm under load
            <ShortArrow style={{ transform: 'rotate(-20deg)' }} />
          </span>
          <span className="annot-side a-r hand">
            <ShortArrow style={{ transform: 'rotate(200deg)' }} />
            writes tests
          </span>
          <span className="annot-side a-bl hand">
            fast learner
            <ShortArrow style={{ transform: 'rotate(30deg) scaleX(-1)' }} />
          </span>
          <span className="annot-side a-br hand">
            <ShortArrow style={{ transform: 'rotate(-210deg)' }} />
            team player
          </span>
        </div>

        <div className="hello-copy">
          <p className="eyebrow" data-up>
            a short introduction
          </p>
          <h2 className="display big-head">
            <Split text="Hello." />
          </h2>
          <Squiggle className="head-squiggle" />

          <p data-up style={{ marginTop: 'clamp(20px, 3vw, 34px)' }}>
            I am a full stack developer in Lucknow. For seven years I have built Node.js services, REST APIs,
            microservices and real-time apps for SaaS, fintech and hospitality teams. I like{' '}
            <span className="mark">clear API contracts</span>, queue-driven workers and{' '}
            <span className="mark">logs that answer questions at 2am</span>. When I am not shipping, I read about
            system design and publish small npm packages other teams can reuse.
          </p>

          <p className="hand hand-note" data-up>
            right now: leading frontend work at Mr. Robo
          </p>
        </div>
      </div>
    </Section>
  )
}
