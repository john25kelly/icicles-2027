import { useEffect, useState } from 'react'
import './App.css'

const raceDates = [
  '10 January',
  '17 January',
  '24 January',
  '31 January',
  '7 February',
]

const rota = [
  { date: 'Sun 10 Jan', committee: 'Oliver Reed', crew1: 'John Kelly', crew2: 'Emily Carter', orangeHelm: 'Thomas Blake', orangeCrew: 'Sophie Green', blackHelm: 'Liam Harper', blackCrew: 'Grace Turner', ospreyHelm: 'Noah Walker', ospreyCrew1: 'Isla Bennett', ospreyCrew2: 'Ella Morgan', shore: 'Henry Cole', support1: 'Mia Clarke', results: 'Sophie Green' },
  { date: 'Sun 17 Jan', committee: 'Oliver Reed', crew1: 'John Kelly', crew2: 'Jack Foster', orangeHelm: 'Thomas Blake', orangeCrew: 'Sophie Green', blackHelm: 'Liam Harper', blackCrew: 'Grace Turner', ospreyHelm: 'Noah Walker', ospreyCrew1: 'Isla Bennett', ospreyCrew2: 'Ella Morgan', shore: 'Henry Cole', support1: 'Ruby Hayes', results: 'Sophie Green' },
  { date: 'Sun 24 Jan', committee: 'Oliver Reed', crew1: 'John Kelly', crew2: 'Ella Morgan', orangeHelm: 'Thomas Blake', orangeCrew: 'Sophie Green', blackHelm: 'Liam Harper', blackCrew: 'Grace Turner', ospreyHelm: 'Noah Walker', ospreyCrew1: 'Isla Bennett', ospreyCrew2: 'Ella Morgan', shore: 'Henry Cole', support1: '—', results: 'Sophie Green' },
  { date: 'Sun 31 Jan', committee: 'Oliver Reed', crew1: 'John Kelly', crew2: 'Jack Foster', orangeHelm: 'Thomas Blake', orangeCrew: 'Sophie Green', blackHelm: 'Liam Harper', blackCrew: 'Emily Carter', ospreyHelm: 'Noah Walker', ospreyCrew1: 'Isla Bennett', ospreyCrew2: 'Ella Morgan', shore: 'Henry Cole', support1: 'Ruby Hayes', results: 'Sophie Green' },
  { date: 'Sun 7 Feb', committee: 'Oliver Reed', crew1: 'John Kelly', crew2: 'Ella Morgan', orangeHelm: 'Thomas Blake', orangeCrew: 'Sophie Green', blackHelm: 'Liam Harper', blackCrew: 'Emily Carter', ospreyHelm: 'Noah Walker', ospreyCrew1: 'Isla Bennett', ospreyCrew2: 'Ella Morgan', shore: 'Henry Cole', support1: 'Mia Clarke', results: 'Sophie Green' },
]

function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false)
  const navigate = (next) => {
    setPage(next)
    setOpen(false)
  }
  return (
    <header className="topbar">
      <a className="brand" href="#race-info" onClick={() => navigate('race')}>
        <img src={`${import.meta.env.BASE_URL}edyc-flag.png`} alt="EDYC" />
        <span><strong>Icicles</strong><small>East Down Yacht Club</small></span>
      </a>
      <button className="menu-button" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        <button className={page === 'race' ? 'active' : ''} onClick={() => navigate('race')}>Race information</button>
        <button className={page === 'rota' ? 'active' : ''} onClick={() => navigate('rota')}>Duty rota</button>
        <a href="https://www.edyc.co.uk" target="_blank" rel="noreferrer">EDYC website</a>
      </nav>
    </header>
  )
}

function RaceInfo() {
  return (
    <main className="page">
      <section className="hero-panel">
        <p className="eyebrow">2027 Winter Series</p>
        <h1>Icicles</h1>
        <p className="subtitle">Sunday 10 January – Sunday 7 February</p>
      </section>

      <section className="summary-grid" aria-label="Race schedule">
        <article className="summary-card">
          <span>High water</span>
          <strong>Weekly</strong>
          <small>See the race schedule below</small>
        </article>
        <article className="summary-card">
          <span>Race start</span>
          <strong>Weekly</strong>
          <small>See the race schedule below</small>
        </article>
        <article className="summary-card">
          <span>Racing dates</span>
          <strong>5 Sundays</strong>
          <small>East Down Yacht Club</small>
        </article>
      </section>

      <section className="content-card schedule-card">
        <div className="section-heading">
          <div><p className="eyebrow">2027 season</p><h2>Race schedule</h2></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Race date</th><th>High water</th><th>Race start</th></tr></thead>
            <tbody>
              {raceDates.map((date) => (
                <tr key={date}><td><strong>{date}</strong></td><td>TBC</td><td>TBC</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="content-card competitors-card">
        <div className="section-heading">
          <div><p className="eyebrow">Entry list</p><h2>Competitors</h2></div>
          <span className="count">To be confirmed</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Competitor</th><th>Sail number</th><th>Dinghy type</th><th>Handed</th></tr></thead>
            <tbody><tr><td colSpan="4" className="empty">The competitor list will appear here once entries are confirmed.</td></tr></tbody>
          </table>
        </div>
      </section>

      <section className="dates-strip" aria-label="Series dates">
        {raceDates.map((date) => <span key={date}>{date}</span>)}
      </section>
    </main>
  )
}

function Rota() {
  return (
    <main className="page">
      <section className="hero-panel compact">
        <p className="eyebrow">2027 Winter Series</p>
        <h1>Duty rota</h1>
        <p className="subtitle">Volunteer allocations for each race Sunday</p>
      </section>
      <section className="content-card rota-card">
        <div className="table-wrap">
          <table className="rota-table">
            <thead><tr><th>Date</th><th>Committee boat</th><th>Orange Humber</th><th>Black Humber</th><th>Osprey</th><th>Shore</th><th>Results</th></tr></thead>
            <tbody>{rota.map((row) => (
              <tr key={row.date}><td><strong>{row.date}</strong></td>
                <td><strong>{row.committee}</strong><small>Crew: {row.crew1}, {row.crew2}</small></td>
                <td><strong>{row.orangeHelm}</strong><small>Crew: {row.orangeCrew}</small></td>
                <td><strong>{row.blackHelm}</strong><small>Crew: {row.blackCrew}</small></td>
                <td><strong>{row.ospreyHelm}</strong><small>{row.ospreyCrew1}, {row.ospreyCrew2}</small></td>
                <td><strong>{row.shore}</strong><small>Support: {row.support1}</small></td>
                <td>{row.results}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

function App() {
  const [page, setPage] = useState(() => window.location.hash === '#rota' ? 'rota' : 'race')
  useEffect(() => { window.location.hash = page === 'rota' ? '#rota' : '#race-info' }, [page])
  return (
    <>
      <Nav page={page} setPage={setPage} />
      {page === 'race' ? <RaceInfo /> : <Rota />}
      <footer><span>East Down Yacht Club</span><a href="https://www.edyc.co.uk" target="_blank" rel="noreferrer">edyc.co.uk</a></footer>
    </>
  )
}

export default App
