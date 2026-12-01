import React, { useEffect, useMemo, useState } from 'react'
import './style.css'

const demoMatches = [
  { id: 1, league: 'ENGLISH PREMIER LEAGUE', home: 'Arsenal', away: 'Chelsea', hs: 2, as: 1, status: 'LIVE', minute: "67'", venue: 'Emirates Stadium' },
  { id: 2, league: 'SPANISH LA LIGA', home: 'Barcelona', away: 'Real Madrid', hs: 1, as: 1, status: 'LIVE', minute: "54'", venue: 'Estadi Olímpic' },
  { id: 3, league: 'ITALIAN SERIE A', home: 'Inter Milan', away: 'AC Milan', hs: null, as: null, status: 'UPCOMING', minute: '20:00', venue: 'San Siro' },
  { id: 4, league: 'GERMAN BUNDESLIGA', home: 'Bayern Munich', away: 'Dortmund', hs: 3, as: 1, status: 'LIVE', minute: "72'", venue: 'Allianz Arena' },
  { id: 5, league: 'ENGLISH PREMIER LEAGUE', home: 'Liverpool', away: 'Manchester City', hs: null, as: null, status: 'UPCOMING', minute: '18:30', venue: 'Anfield' },
  { id: 6, league: 'FRENCH LIGUE 1', home: 'PSG', away: 'Marseille', hs: 2, as: 0, status: 'FINISHED', minute: 'FT', venue: 'Parc des Princes' },
  { id: 7, league: 'UEFA CHAMPIONS LEAGUE', home: 'Real Madrid', away: 'Liverpool', hs: 1, as: 2, status: 'FINISHED', minute: 'FT', venue: 'Santiago Bernabéu' },
  { id: 8, league: 'ENGLISH PREMIER LEAGUE', home: 'Manchester United', away: 'Tottenham', hs: null, as: null, status: 'UPCOMING', minute: 'Tomorrow', venue: 'Old Trafford' },
]

const leagues = ['All competitions', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League']
const leagueMatch = (match, filter) => filter === 'All competitions' || match.league.toLowerCase().includes(filter.toLowerCase())

function MatchCard({ match, onOpen, favourite, onToggleFavourite }) {
  const live = match.status === 'LIVE'
  return (
    <article className="match-card">
      <div className="match-card-top">
        <span>{match.league}</span>
        <span className={live ? 'live-tag' : 'match-status'}>{live ? `LIVE ${match.minute}` : match.status === 'FINISHED' ? 'FULL TIME' : match.minute}</span>
      </div>
      <div className="match-score-row">
        <button className="team-side" onClick={() => onToggleFavourite(match.home)} aria-label={`Favourite ${match.home}`}>
          <span className="team-mark">{match.home.slice(0, 2).toUpperCase()}</span><strong>{match.home}</strong><span className="star">{favourite(match.home) ? '★' : '☆'}</span>
        </button>
        <div className="score-box"><strong>{match.hs == null ? '—' : match.hs} : {match.as == null ? '—' : match.as}</strong><small>{match.minute}</small></div>
        <button className="team-side team-side-away" onClick={() => onToggleFavourite(match.away)} aria-label={`Favourite ${match.away}`}>
          <span className="star">{favourite(match.away) ? '★' : '☆'}</span><strong>{match.away}</strong><span className="team-mark">{match.away.slice(0, 2).toUpperCase()}</span>
        </button>
      </div>
      <div className="match-card-bottom"><span>{match.venue}</span><button onClick={() => onOpen(match)}>Match centre ↗</button></div>
    </article>
  )
}

export default function App() {
  const [matches, setMatches] = useState(demoMatches)
  const [dataSource, setDataSource] = useState('DEMO DATA')
  const [filter, setFilter] = useState('All')
  const [league, setLeague] = useState('All competitions')
  const [search, setSearch] = useState('')
  const [favourites, setFavourites] = useState([])
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [activeNav, setActiveNav] = useState('Home')
  const [loading, setLoading] = useState(false)

  // This endpoint is a placeholder for the future server-side football-data proxy.
  // It will not be used unless your server implements it. Demo content remains clearly labelled.
  useEffect(() => {
    let cancelled = false
    async function loadMatches() {
      setLoading(true)
      try {
        const response = await fetch('/api/football/matches')
        if (!response.ok) throw new Error('Football data endpoint not available')
        const data = await response.json()
        if (!cancelled && Array.isArray(data.matches) && data.matches.length) {
          setMatches(data.matches)
          setDataSource('PROVIDER DATA')
        }
      } catch {
        if (!cancelled) {
          setMatches(demoMatches)
          setDataSource('DEMO DATA')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadMatches()
    return () => { cancelled = true }
  }, [])

  const shownMatches = useMemo(() => matches.filter(match => {
    const status = match.status?.toUpperCase()
    const filterMatch = filter === 'All' || (filter === 'Live' && status === 'LIVE') || (filter === 'Upcoming' && status === 'UPCOMING') || (filter === 'Finished' && status === 'FINISHED')
    const searchMatch = `${match.home} ${match.away} ${match.league}`.toLowerCase().includes(search.toLowerCase())
    return filterMatch && leagueMatch(match, league) && searchMatch
  }), [matches, filter, league, search])

  const toggleFavourite = (team) => setFavourites(current => current.includes(team) ? current.filter(t => t !== team) : [...current, team])
  const isFavourite = (team) => favourites.includes(team)

  const navItems = ['Home', 'Live Scores', 'Fixtures', 'Results', 'News', 'Watch Live']
  const scrollToMatches = () => document.getElementById('matches')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#home"><span className="brand-icon">⚽</span><span><strong>GOALZONE LIVE</strong><small>FOOTBALL CENTRE</small></span></a>
        <span className="demo-badge">{dataSource}</span>
        <button className="sign-in" onClick={() => alert('Account sign-in will be added in a later upgrade.')}>Sign in</button>
      </header>
      <nav className="main-nav">
        {navItems.map(item => <button key={item} className={activeNav === item ? 'nav-active' : ''} onClick={() => { setActiveNav(item); if (item === 'Live Scores' || item === 'Fixtures' || item === 'Results') { setFilter(item === 'Live Scores' ? 'Live' : item === 'Fixtures' ? 'Upcoming' : 'Finished'); scrollToMatches() } else if (item === 'Home') setFilter('All'); else document.getElementById(item === 'News' ? 'news' : 'watch')?.scrollIntoView({ behavior: 'smooth' }) }}>{item}</button>)}
        <button className="favourites-nav" onClick={() => { setSearch(favourites.join(' ')); scrollToMatches() }}>★ My teams</button>
      </nav>
      <main>
        <section className="hero" id="home">
          <div className="hero-copy"><span className="eyebrow">YOUR GLOBAL FOOTBALL HUB</span><h1>THE GAME.<br/><span>LIVE & LOUD.</span></h1><p>Scores, fixtures, results and stories. Everything happening in football, all in one place.</p><div className="hero-actions"><button className="primary-button" onClick={scrollToMatches}>Explore live scores ↗</button><button className="secondary-button" onClick={() => { setFilter('Upcoming'); scrollToMatches() }}>View fixtures</button></div><div className="hero-stats"><div><strong>{matches.filter(m => m.status === 'LIVE').length}</strong><span>Live preview matches</span></div><div><strong>6</strong><span>Competitions</span></div><div><strong>24/7</strong><span>Football coverage</span></div></div></div>
          <div className="hero-art"><div className="hero-art-label">MATCHDAY<br/><strong>ZONE</strong></div><span className="hero-ball">⚽</span><small>FOLLOW EVERY MOMENT<br/>EST. 2026</small></div>
        </section>
        <section className="quick-links"><a href="#matches"><span>◉</span><strong>LIVE SCORES</strong><small>Match tracking</small></a><a href="#matches"><span>▦</span><strong>FIXTURES</strong><small>Upcoming games</small></a><a href="#tables"><span>♜</span><strong>TABLES</strong><small>Competition standings</small></a><a href="#news"><span>▤</span><strong>NEWS</strong><small>Football stories</small></a></section>
        <section className="match-section" id="matches"><div className="section-heading"><div><span className="eyebrow">ON THE PITCH</span><h2>Match centre</h2><p>Explore the matchday action.</p></div><span className="sample-label">{dataSource === 'DEMO DATA' ? 'SAMPLE SCORES' : 'CONNECTED DATA'}</span></div>
          <div className="match-controls"><div className="match-tabs">{['All', 'Live', 'Upcoming', 'Finished'].map(t => <button key={t} className={filter === t ? 'tab-active' : ''} onClick={() => setFilter(t)}>{t}{t === 'Live' && matches.filter(m => m.status === 'LIVE').length ? matches.filter(m => m.status === 'LIVE').length : ''}</button>)}</div><select value={league} onChange={e => setLeague(e.target.value)} aria-label="Filter competition">{leagues.map(l => <option key={l}>{l}</option>)}</select><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teams or competitions" aria-label="Search teams"/></div>
          {loading && <p className="data-message">Checking football data connection…</p>}
          {shownMatches.length ? <div className="match-grid">{shownMatches.map(match => <MatchCard key={match.id ?? `${match.home}-${match.away}`} match={match} onOpen={setSelectedMatch} favourite={isFavourite} onToggleFavourite={toggleFavourite}/>)}</div> : <div className="empty-state">No matches found. Try another filter.</div>}
          {dataSource === 'DEMO DATA' && <p className="data-message">These scores and match details are demonstration content, not live sports data.</p>}
        </section>
        <section className="explore-section" id="tables"><span className="eyebrow">EXPLORE THE GAME</span><h2>Beyond the scoreboard</h2><div className="feature-grid"><article><span>🏆</span><h3>Competitions</h3><p>Explore the world's top football leagues and tournaments.</p><div className="league-list">Premier League · La Liga · Serie A · Bundesliga · Ligue 1 · Champions League</div></article><article id="watch"><span>▶</span><h3>Where to watch</h3><p>Find official broadcasters and authorised streaming options for football matches.</p><a href="#watch">Explore watch guide ↗</a><small>Broadcast information will be added by region and match.</small></article><article id="news"><span>▤</span><h3>Football news</h3><p>Stories, previews and updates from across the football world.</p><a href="#news">Explore news ↗</a><small>News integration will be added in a later upgrade.</small></article></div></section>
        <section className="newsletter"><span className="eyebrow">STAY IN THE GAME</span><h2>Football, straight to your inbox.</h2><p>Newsletter sign-up preview. Email collection will be activated with backend setup.</p><button onClick={() => alert('Newsletter sign-up will be activated in a later upgrade.')}>Join ↗</button></section>
      </main>
      <footer><div className="footer-brand"><strong>⚽ GOALZONE LIVE</strong><small>YOUR GLOBAL FOOTBALL HUB</small></div><div className="footer-links">{navItems.map(item => <a key={item} href={item === 'Home' ? '#home' : '#matches'}>{item}</a>)}</div><p>© 2026 GOALZONE LIVE. Scores and fixtures shown are preview data until a provider is connected.</p></footer>
      {selectedMatch && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedMatch(null)}><div className="match-modal" role="dialog" aria-modal="true" aria-label="Match details" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelectedMatch(null)}>×</button><span className="eyebrow">{selectedMatch.league}</span><h2>{selectedMatch.home} {selectedMatch.hs == null ? '—' : selectedMatch.hs} : {selectedMatch.as == null ? '—' : selectedMatch.as} {selectedMatch.away}</h2><p>{selectedMatch.status} · {selectedMatch.minute}</p><p>{selectedMatch.venue}</p><p className="data-message">Match statistics and events will be available after a football data provider is connected.</p></div></div>}
    </div>
  )
}
