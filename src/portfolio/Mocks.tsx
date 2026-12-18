export function DashboardMock() {
  const bars = [42, 58, 36, 74, 52, 88, 64, 96, 72, 84, 60, 90]
  return (
    <div className="window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span className="window-url">app.mrrobo.io / datasets</span>
      </div>
      <div className="window-body">
        <div className="mock-top">
          <span className="mock-brand">Mr. Robo</span>
          <span className="mock-chips">
            <span className="mock-chip on">verified</span>
            <span className="mock-chip">pending</span>
            <span className="mock-chip">flagged</span>
          </span>
        </div>
        <div className="mock-tiles">
          <div className="mock-tile">
            <b>102,481</b>
            <span>datasets</span>
          </div>
          <div className="mock-tile">
            <b>99.2%</b>
            <span>verified</span>
          </div>
          <div className="mock-tile">
            <b>184ms</b>
            <span>p95 api</span>
          </div>
        </div>
        <div className="chart">
          {bars.map((height, i) => (
            <i key={i} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="rows">
          <div>
            <b>Batch #4821</b>
            <span>verified · 12s</span>
          </div>
          <div>
            <b>Batch #4820</b>
            <span>verified · 9s</span>
          </div>
          <div>
            <b>Batch #4819</b>
            <span>queued · worker 3</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TradeMock() {
  const candles = [
    { h: 38, d: false },
    { h: 54, d: true },
    { h: 46, d: false },
    { h: 68, d: false },
    { h: 40, d: true },
    { h: 72, d: false },
    { h: 58, d: true },
    { h: 84, d: false },
    { h: 62, d: false },
    { h: 92, d: false },
    { h: 70, d: true },
    { h: 96, d: false },
  ]
  return (
    <div className="window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span className="window-url">koinpro.exchange / trade</span>
      </div>
      <div className="window-body">
        <div className="trade-head">
          <span className="trade-pair">ETH / USDT</span>
          <span className="trade-price">+4.82% · 3,142.60</span>
        </div>
        <div className="candles">
          {candles.map((candle, i) => (
            <i key={i} className={candle.d ? 'dn' : ''} style={{ height: `${candle.h}%` }} />
          ))}
        </div>
        <div className="rows">
          <div>
            <b>Long 10x</b>
            <span>liquid · 2,980.10</span>
          </div>
          <div>
            <b>Short 3x</b>
            <span>open · 3,160.40</span>
          </div>
          <div>
            <b>Socket</b>
            <span>live · 12ms</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function BookingMock() {
  return (
    <div className="window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span className="window-url">pickara.com / reservations</span>
      </div>
      <div className="window-body">
        <div className="mock-top">
          <span className="mock-brand">Pickara</span>
          <span className="mock-chips">
            <span className="mock-chip on">rooms</span>
            <span className="mock-chip">tables</span>
            <span className="mock-chip">meeting</span>
          </span>
        </div>
        <div className="room-list">
          <div className="room">
            <span className="room-thumb" />
            <span className="room-meta">
              <b>Deluxe double</b>
              <span>12 — 15 Mar · 2 guests</span>
            </span>
            <span className="room-btn">Book</span>
          </div>
          <div className="room">
            <span className="room-thumb" style={{ background: 'linear-gradient(150deg, #9fb4c9, #4c5f72)' }} />
            <span className="room-meta">
              <b>Terrace suite</b>
              <span>12 — 15 Mar · 2 guests</span>
            </span>
            <span className="room-btn">Book</span>
          </div>
          <div className="room">
            <span className="room-thumb" style={{ background: 'linear-gradient(150deg, #c9a274, #5c4630)' }} />
            <span className="room-meta">
              <b>Table for four</b>
              <span>today · 8:30 pm</span>
            </span>
            <span className="room-btn">Reserve</span>
          </div>
        </div>
        <div className="rows">
          <div>
            <b>Payment</b>
            <span>captured · ₹8,420</span>
          </div>
          <div>
            <b>Status</b>
            <span>confirmed · #PK-2291</span>
          </div>
        </div>
      </div>
    </div>
  )
}
