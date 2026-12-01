import React, { useMemo, useState } from 'react'

const demoMatches = [
  { id: 1, league: 'Premier League', country: 'England', home: 'Arsenal', away: 'Chelsea', homeScore: 2, awayScore: 1, status: 'LIVE', time: "67'", date: 'Today', venue: 'Emirates Stadium' },
  { id: 2, league: 'La Liga', country: 'Spain', home: 'Barcelona', away: 'Real Madrid', homeScore: 1, awayScore: 1, status: 'LIVE', time: "54'", date: 'Today', venue: 'Estadi Olímpic' },
  { id: 3, league: 'Serie A', country: 'Italy', home: 'Inter Milan', away: 'AC Milan', homeScore: 0, awayScore: 0, status: 'UPCOMING', time: '20:00', date: 'Today', venue: 'San Siro' },
  { id: 4, league: 'Bundesliga', country: 'Germany', home: 'Bayern Munich', away: 'Dortmund', homeScore: 3, awayScore: 1, status: 'LIVE', time: "72'", date: 'Today', venue: 'Allianz Arena' },
  { id: 5, league: 'Premier League', country: 'England', home: 'Liverpool', away: 'Manchester City', homeScore: 0, awayScore: 0, status: 'UPCOMING', time: '18:30', date: 'Today', venue: 'Anfield' },
  { id: 6, league: 'Ligue 1', country: 'France', home: 'PSG', away: 'Marseille', homeScore: 2, awayScore: 0, status: 'FINISHED', time: 'FT', date: 'Yesterday', venue: 'Parc des Princes' },
  { id: 7, league: 'Champions League', country: 'Europe', home: 'Real Madrid', away: 'Liverpool', homeScore: 1, awayScore: 2, status: 'FINISHED', time: 'FT', date: 'Yesterday', venue: 'Santiago Bernabéu' },
  { id: 8, league: 'Premier League', country: 'England', home: 'Manchester United', away: 'Tottenham', homeScore: 0, awayScore: 0, status: 'UPCOMING', time: '21:00', date: 'Tomorrow', venue: 'Old Trafford' },
]

const leagueList = ['All competitions', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League']
const navItems = ['Home', 'Live Scores', 'Fixtures', 'Results', 'News', 'Watch Live']

const newsItems = [
  { tag: 'MATCH PREVIEW', title: 'The big match preview: what to watch this weekend', text: 'Explore key storylines, form and talking points ahead of the next round of football.', time: 'Editorial placeholder' },
  { tag: 'TRANSFER WATCH', title: 'Transfer window watch', text: 'Follow transfer rumours and confirmed moves with a clear distinction between speculation and news.', time: 'Editorial placeholder' },
  { tag: 'FOOTBALL', title: 'The latest around the game', text: 'A football news section is ready to connect to a news provider or editorial feed.', time: 'Editorial placeholder' },
]

function statusLabel(match) {
  if (match.status === 'LIVE') return `LIVE ${match.time}`
  if (match.status === 'FINISHED') return 'FULL TIME'
  return match.time
}

function MatchCard({ match, onDetails, favouriteTeams, onToggleFavourite }) {
  const favHome = favouriteTeams.includes(match.home)
  const favAway = favouriteTeams.includes(match.away)
  return (
    <article className="gz-match-card">
      <div className="gz-match-meta">
        <span className="gz-competition">{match.country} · {match.league}</span>
        <span className={`gz-status ${match.status.toLowerCase()}`}>{statusLabel(match)}</span>
      </div>
      <div className="gz-match-main">
        <div className="gz-team">
          <button className={`gz-star ${favHome ? 'selected' : ''}`} aria-label={`Favourite ${match.home}`} onClick={() => onToggleFavourite(match.home)}>{favHome ? '★' : '☆'}</button>
          <span className="gz-team-badge">{match.home.slice(0, 2).toUpperCase()}</span>
          <strong>{match.home}</strong>
        </div>
        <div className="gz-score">
          <strong>{match.status === 'UPCOMING' ? '— : —' : `${match.homeScore} : ${match.awayScore}`}</strong>
          <span>{match.status === 'FINISHED' ? 'FT' : match.status === 'LIVE' ? match.time : match.date}</span>
        </div>
        <div className="gz-team away">
          <strong>{match.away}</strong>
          <span className="gz-team-badge">{match.away.slice(0, 2).toUpperCase()}</span>
          <button className={`gz-star ${favAway ? 'selected' : ''}`} aria-label={`Favourite ${match.away}`} onClick={() => onToggleFavourite(match.away)}>{favAway ? '★' : '☆'}</button>
        </div>
      </div>
      <div className="gz-match-bottom">
        <span>{match.venue}</span>
        <button onClick={() => onDetails(match)}>Match centre ↗</button>
      </div>
    </article>
  )
}

export default function App() {
  const [activeNav, setActiveNav] = useState('Home')
  const [statusFilter, setStatusFilter] = useState('All')
  const [leagueFilter, setLeagueFilter] = useState('All competitions')
  const [search, setSearch] = useState('')
  const [favouriteTeams, setFavouriteTeams] = useState([])
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [showFavourites, setShowFavourites] = useState(false)
  const [email, setEmail] = useState('')
  const [notice, setNotice] = useState('')

  const matches = useMemo(() => {
    let list = [...demoMatches]
    if (activeNav === 'Fixtures') list = list.filter(m => m.status === 'UPCOMING')
    if (activeNav === 'Results') list = list.filter(m => m.status === 'FINISHED')
    if (activeNav === 'Live Scores' || statusFilter === 'Live') list = list.filter(m => m.status === 'LIVE')
    if (statusFilter === 'Upcoming') list = list.filter(m => m.status === 'UPCOMING')
    if (statusFilter === 'Finished') list = list.filter(m => m.status === 'FINISHED')
    if (leagueFilter !== 'All competitions') list = list.filter(m => m.league === leagueFilter)
    if (showFavourites) list = list.filter(m => favouriteTeams.includes(m.home) || favouriteTeams.includes(m.away))
    if (search.trim()) list = list.filter(m => `${m.home} ${m.away} ${m.league} ${m.country}`.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [activeNav, statusFilter, leagueFilter, search, showFavourites, favouriteTeams])

  const liveCount = demoMatches.filter(m => m.status === 'LIVE').length

  const toggleFavourite = team => {
    setFavouriteTeams(prev => prev.includes(team) ? prev.filter(t => t !== team) : [...prev, team])
  }

  const selectNav = item => {
    setActiveNav(item)
    setShowFavourites(false)
    setStatusFilter('All')
    setSelectedMatch(null)
    if (item === 'Watch Live' || item === 'News') {
      document.getElementById('gz-secondary')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      document.getElementById('gz-matches')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const submitNewsletter = e => {
    e.preventDefault()
    setNotice(email.trim() ? 'Thanks! Newsletter signup will be connected when a backend is added.' : 'Please enter an email address.')
  }

  const matchesHeading = activeNav === 'Fixtures' ? 'Upcoming fixtures' : activeNav === 'Results' ? 'Recent results' : activeNav === 'Live Scores' ? 'Live matches' : 'Match centre'

  return (
    <div className="gz-app">
      <header className="gz-header">
        <a className="gz-brand" href="#home" onClick={() => selectNav('Home')}>
          <span className="gz-brand-mark">G</span>
          <span className="gz-brand-name">GOALZONE <b>LIVE</b><small>FOOTBALL CENTRE</small></span>
        </a>
        <div className="gz-header-right">
          <span className="gz-demo-pill"><i /> DEMO DATA</span>
          <button className="gz-signin" onClick={() => setNotice('Sign-in will be connected after account setup.')}>Sign in</button>
        </div>
      </header>

      <nav className="gz-nav" aria-label="Main navigation">
        {navItems.map(item => <button key={item} className={activeNav === item ? 'active' : ''} onClick={() => selectNav(item)}>{item === 'Live Scores' && <i className="gz-nav-dot" />}{item}</button>)}
        <button className={`gz-fav-nav ${showFavourites ? 'active' : ''}`} onClick={() => { setShowFavourites(true); setActiveNav('Live Scores'); document.getElementById('gz-matches')?.scrollIntoView({ behavior: 'smooth' }) }}>★ My teams</button>
      </nav>

      <main id="home" className="gz-main">
        <section className="gz-hero">
          <div className="gz-hero-copy">
            <span className="gz-overline"><i /> YOUR GLOBAL FOOTBALL HUB</span>
            <h1>THE GAME.<br /><span>LIVE & LOUD.</span></h1>
            <p>Scores, fixtures, results and stories. Everything happening in football, all in one place.</p>
            <div className="gz-hero-actions">
              <button className="gz-primary" onClick={() => selectNav('Live Scores')}>Explore live scores <span>↗</span></button>
              <button className="gz-secondary-btn" onClick={() => selectNav('Fixtures')}>View fixtures</button>
            </div>
            <div className="gz-hero-stats"><div><b>{liveCount}</b><span>Live preview matches</span></div><div><b>{leagueList.length - 1}</b><span>Competitions</span></div><div><b>24/7</b><span>Football coverage</span></div></div>
          </div>
          <div className="gz-hero-visual"><div className="gz-orbit gz-orbit-one" /><div className="gz-orbit gz-orbit-two" /><div className="gz-football-art">⚽</div><span className="gz-visual-label">MATCHDAY<br /><b>ZONE</b></span><div className="gz-hero-glow" /></div>
          <div className="gz-hero-bottomline"><span>FOLLOW EVERY MOMENT</span><span>EST. 2026</span></div>
        </section>

        <section className="gz-metrics">
          <div><span className="gz-metric-icon">◉</span><div><b>LIVE SCORES</b><small>Match tracking</small></div></div>
          <div><span className="gz-metric-icon">▦</span><div><b>FIXTURES</b><small>Upcoming games</small></div></div>
          <div><span className="gz-metric-icon">♜</span><div><b>TABLES</b><small>Competition standings</small></div></div>
          <div><span className="gz-metric-icon">▤</span><div><b>NEWS</b><small>Football stories</small></div></div>
        </section>

        <section className="gz-match-area" id="gz-matches">
          <div className="gz-section-head">
            <div><span className="gz-section-label">ON THE PITCH</span><h2>{matchesHeading}</h2><p>Explore the matchday action.</p></div>
            <span className="gz-data-warning">SAMPLE SCORES</span>
          </div>
          <div className="gz-filter-toolbar">
            <div className="gz-status-tabs">{['All', 'Live', 'Upcoming', 'Finished'].map(t => <button key={t} className={statusFilter === t ? 'active' : ''} onClick={() => { setStatusFilter(t); setShowFavourites(false) }}>{t}{t === 'Live' && <span className="gz-tab-count">{liveCount}</span>}</button>)}</div>
            <div className="gz-filter-right"><select value={leagueFilter} onChange={e => setLeagueFilter(e.target.value)} aria-label="Filter competition">{leagueList.map(l => <option key={l}>{l}</option>)}</select><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search team or league…" aria-label="Search matches" /></div>
          </div>
          {showFavourites && <div className="gz-fav-note">Showing matches involving your favourite teams. Tap ☆ beside a team to add it to favourites.</div>}
          <div className="gz-match-grid">
            {matches.map(match => <MatchCard key={match.id} match={match} onDetails={setSelectedMatch} favouriteTeams={favouriteTeams} onToggleFavourite={toggleFavourite} />)}
          </div>
          {matches.length === 0 && <div className="gz-empty">No matches found. Try another filter or search.</div>}
          <p className="gz-preview-disclaimer">These scores and match details are demonstration content, not live sports data.</p>
        </section>

        <section className="gz-secondary-content" id="gz-secondary">
          <div className="gz-secondary-head"><div><span className="gz-section-label">EXPLORE THE GAME</span><h2>Beyond the scoreboard</h2></div></div>
          <div className="gz-secondary-grid">
            <article className="gz-content-card gz-leagues-card"><span className="gz-card-icon">🏆</span><h3>Competitions</h3><p>Explore the world's top football leagues and tournaments.</p><div className="gz-league-pills">{leagueList.slice(1).map(l => <button key={l} onClick={() => { setLeagueFilter(l); setActiveNav('Home'); document.getElementById('gz-matches')?.scrollIntoView({ behavior: 'smooth' }) }}>{l}</button>)}</div></article>
            <article className="gz-content-card gz-watch-card"><span className="gz-card-icon">▶</span><h3>Where to watch</h3><p>Find official broadcasters and authorised streaming options for football matches.</p><button className="gz-card-link" onClick={() => selectNav('Watch Live')}>Explore watch guide ↗</button><p className="gz-small-note">Broadcast information will be added by region and match.</p></article>
            <article className="gz-content-card gz-news-card"><span className="gz-card-icon">▤</span><h3>Football news</h3><p>Stories, previews and updates from across the football world.</p><button className="gz-card-link" onClick={() => selectNav('News')}>Explore news ↗</button></article>
          </div>
        </section>

        {(activeNav === 'News' || activeNav === 'Watch Live') && <section className="gz-dynamic-panel">
          <span className="gz-section-label">{activeNav === 'News' ? 'NEWSROOM' : 'BROADCAST GUIDE'}</span>
          <h2>{activeNav === 'News' ? 'Football news' : 'Watch football legally'}</h2>
          {activeNav === 'News' ? newsItems.map(item => <article className="gz-news-item" key={item.title}><span>{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><small>{item.time}</small></article>) : <div className="gz-watch-guide"><p>GOALZONE LIVE will help viewers find authorised broadcasters and official streaming services. Availability varies by country and competition.</p><p>Broadcast listings are not yet connected. We will add verified links when the match-data and broadcast sources are ready.</p></div>}
        </section>}

        <section className="gz-newsletter">
          <div><span className="gz-section-label">STAY IN THE GAME</span><h2>Football, straight to your inbox.</h2><p>Newsletter sign-up preview. Email collection will be activated with backend setup.</p></div>
          <form onSubmit={submitNewsletter}><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" /><button type="submit">Join ↗</button></form>
          {notice && <p className="gz-notice">{notice}</p>}
        </section>
      </main>

      <footer className="gz-footer"><div className="gz-footer-brand"><span className="gz-brand-mark">G</span><div><b>GOALZONE LIVE</b><small>YOUR GLOBAL FOOTBALL HUB</small></div></div><div className="gz-footer-links">{navItems.map(item => <button key={item} onClick={() => selectNav(item)}>{item}</button>)}</div><div className="gz-footer-bottom"><span>© 2026 GOALZONE LIVE</span><span>Scores and fixtures shown are preview data until a provider is connected.</span></div></footer>

      {selectedMatch && <div className="gz-modal-backdrop" onClick={() => setSelectedMatch(null)}><div className="gz-modal" role="dialog" aria-modal="true" aria-label="Match details" onClick={e => e.stopPropagation()}><button className="gz-modal-close" onClick={() => setSelectedMatch(null)}>×</button><span className="gz-section-label">{selectedMatch.league} · {selectedMatch.country}</span><h2>Match centre</h2><div className="gz-modal-score"><div><span className="gz-team-badge">{selectedMatch.home.slice(0, 2).toUpperCase()}</span><b>{selectedMatch.home}</b></div><strong>{selectedMatch.status === 'UPCOMING' ? '— : —' : `${selectedMatch.homeScore} : ${selectedMatch.awayScore}`}</strong><div><span className="gz-team-badge">{selectedMatch.away.slice(0, 2).toUpperCase()}</span><b>{selectedMatch.away}</b></div></div><div className="gz-modal-info"><p><b>Status:</b> {statusLabel(selectedMatch)}</p><p><b>Venue:</b> {selectedMatch.venue}</p><p><b>Date:</b> {selectedMatch.date}</p></div><p className="gz-preview-disclaimer">Demo match information. Match events, statistics and lineups will be available after a sports-data API is connected.</p></div></div>}
    </div>
  )
}
