
import React, { useState } from 'react'

const matches = [
  { league: 'ENGLISH PREMIER LEAGUE', home: 'Arsenal', away: 'Chelsea', hs: 2, as: 1, status: 'LIVE', minute: "67'" },
  { league: 'SPANISH LA LIGA', home: 'Barcelona', away: 'Real Madrid', hs: 1, as: 1, status: 'LIVE', minute: "54'" },
  { league: 'ITALIAN SERIE A', home: 'Inter Milan', away: 'AC Milan', hs: 0, as: 0, status: 'UPCOMING', minute: '20:00' },
  { league: 'GERMAN BUNDESLIGA', home: 'Bayern Munich', away: 'Dortmund', hs: 3, as: 1, status: 'LIVE', minute: "72'" }
]

const leagues = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League']

export default function App() {
  const [activeTab, setActiveTab] = useState('All')
  const [activeNav, setActiveNav] = useState('Home')

  const filteredMatches = matches.filter(match =>
    activeTab === 'All' ||
    (activeTab === 'Live' && match.status === 'LIVE') ||
    (activeTab === 'Upcoming' && match.status === 'UPCOMING')
  )

  const navItems = ['Home', 'Live Scores', 'Fixtures', 'Results', 'News', 'Watch Live']

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon">⚽</span>
          <span>GOALZONE <b>LIVE</b></span>
        </a>
        <div className="top-actions">
          <span className="live-indicator"><i /> FOOTBALL CENTRE</span>
          <button className="login-btn">Sign In</button>
        </div>
      </header>

      <nav className="navigation">
        {navItems.map(item => (
          <button
            key={item}
            className={activeNav === item ? 'nav-item active' : 'nav-item'}
            onClick={() => setActiveNav(item)}
          >
            {item === 'Live Scores' && <span className="nav-live-dot" />}
            {item}
          </button>
        ))}
      </nav>

      <main className="main-content">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">THE HOME OF FOOTBALL</span>
            <h1>EVERY GOAL.<br /><span>EVERY MOMENT.</span></h1>
            <p>Live football scores, match updates, fixtures, results and football news — all in one place.</p>
            <button className="hero-button" onClick={() => {
              setActiveNav('Live Scores')
              document.getElementById('matches')?.scrollIntoView({ behavior: 'smooth' })
            }}>
              EXPLORE LIVE SCORES <span>→</span>
            </button>
          </div>
          <div className="hero-ball">⚽</div>
          <div className="hero-bottom">YOUR FOOTBALL. YOUR PASSION. YOUR ZONE.</div>
        </section>

        <div className="content-grid">
          <section className="matches-section" id="matches">
            <div className="section-heading">
              <div>
                <span className="section-kicker">MATCH CENTRE</span>
                <h2>Football Scores</h2>
              </div>
              <span className="demo-label">PREVIEW DATA</span>
            </div>

            <div className="match-tabs">
              {['All', 'Live', 'Upcoming'].map(tab => (
                <button
                  key={tab}
                  className={activeTab === tab ? 'tab active' : 'tab'}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="match-list">
              {filteredMatches.map((match, index) => (
                <article className="match-card" key={index}>
                  <div className="match-league">{match.league}</div>
                  <div className="match-details">
                    <div className="team">
                      <span className="team-ball">⚽</span>
                      <strong>{match.home}</strong>
                    </div>
                    <div className="score">
                      <strong>{match.hs} - {match.as}</strong>
                      <span className={match.status === 'LIVE' ? 'match-live' : 'match-upcoming'}>
                        {match.status === 'LIVE' ? `● LIVE ${match.minute}` : match.minute}
                      </span>
                    </div>
                    <div className="team away">
                      <strong>{match.away}</strong>
                      <span className="team-ball">⚽</span>
                    </div>
                  </div>
                  <div className="match-footer">Match details <span>→</span></div>
                </article>
              ))}
              {filteredMatches.length === 0 && <p className="empty-state">No matches in this category.</p>}
            </div>
          </section>

          <aside className="sidebar">
            <div className="side-card">
              <div className="side-title"><h3>TOP LEAGUES</h3><span>✦</span></div>
              {leagues.map((league, index) => (
                <div className="league-item" key={league}>
                  <span className="league-number">0{index + 1}</span>
                  <span>{league}</span>
                  <span className="league-arrow">›</span>
                </div>
              ))}
            </div>

            <div className="side-card watch-card">
              <span className="watch-icon">▶</span>
              <h3>WATCH FOOTBALL</h3>
              <p>Find official broadcasters and authorized live match streams.</p>
              <button onClick={() => setActiveNav('Watch Live')}>EXPLORE STREAMS →</button>
            </div>
          </aside>
        </div>

        <section className="features">
          <div className="feature">
            <span>⚡</span>
            <h3>LIVE SCORES</h3>
            <p>Follow match scores and updates.</p>
          </div>
          <div className="feature">
            <span>📅</span>
            <h3>FIXTURES</h3>
            <p>Keep track of upcoming games.</p>
          </div>
          <div className="feature">
            <span>🏆</span>
            <h3>LEAGUE TABLES</h3>
            <p>Follow your favourite competitions.</p>
          </div>
          <div className="feature">
            <span>📰</span>
            <h3>FOOTBALL NEWS</h3>
            <p>Stay informed about the game.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#">⚽ GOALZONE <b>LIVE</b></a>
        <p>THE WORLD OF FOOTBALL, ALL IN ONE PLACE.</p>
        <span>© 2026 GOALZONE LIVE</span>
      </footer>
    </div>
  )
}
