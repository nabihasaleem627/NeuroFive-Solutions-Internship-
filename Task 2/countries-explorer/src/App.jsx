import { useEffect, useMemo, useState, useCallback } from 'react'
import CountryCard from './components/CountryCard.jsx'
import Loader from './components/Loader.jsx'
import ErrorState from './components/ErrorState.jsx'
import './App.css'

const GOOD_URL =
  'https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region'
// Intentionally broken URL used only for the "simulate failure" demo toggle.
const BAD_URL = 'https://restcountries.com/v3.1/this-endpoint-does-not-exist'

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania', 'Antarctic']

export default function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('All')
  const [simulateError, setSimulateError] = useState(false)

  const fetchCountries = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(simulateError ? BAD_URL : GOOD_URL)
      if (!res.ok) {
        throw new Error(`The server responded with status ${res.status}.`)
      }
      const data = await res.json()
      // Sort alphabetically for a consistent, pleasant list.
      data.sort((a, b) => a.name.common.localeCompare(b.name.common))
      setCountries(data)
    } catch (err) {
      console.error(err)
      setError(
        'We could not load the countries right now. Please check your connection and try again.'
      )
      setCountries([])
    } finally {
      setLoading(false)
    }
  }, [simulateError])

  useEffect(() => {
    fetchCountries()
  }, [fetchCountries])

  // Client-side filtering: instant, no extra network requests.
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return countries.filter((c) => {
      const matchesSearch =
        q === '' || c.name.common.toLowerCase().includes(q)
      const matchesRegion = region === 'All' || c.region === region
      return matchesSearch && matchesRegion
    })
  }, [countries, search, region])

  return (
    <div className="app">
      <header className="header">
        <h1>🌍 Countries Explorer</h1>
        <p className="subtitle">
          Live data from the{' '}
          <a href="https://restcountries.com" target="_blank" rel="noreferrer">
            Rest Countries
          </a>{' '}
          public API
        </p>

        <div className="controls">
          <input
            type="search"
            className="search-input"
            placeholder="Search by country name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search countries by name"
          />

          <select
            className="region-select"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            aria-label="Filter by region"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r === 'All' ? 'All regions' : r}
              </option>
            ))}
          </select>
        </div>

        <label className="sim-toggle" title="For demo purposes: forces the API call to fail so you can see the error state.">
          <input
            type="checkbox"
            checked={simulateError}
            onChange={(e) => setSimulateError(e.target.checked)}
          />
          Simulate API failure (demo)
        </label>
      </header>

      <main className="content">
        {loading && <Loader />}

        {!loading && error && (
          <ErrorState message={error} onRetry={fetchCountries} />
        )}

        {!loading && !error && (
          <>
            <p className="result-count">
              Showing <strong>{filtered.length}</strong> of {countries.length} countries
            </p>

            {filtered.length === 0 ? (
              <div className="empty">
                <span className="empty-emoji">🔎</span>
                <h2>No countries found</h2>
                <p>
                  Nothing matches “{search}”
                  {region !== 'All' ? ` in ${region}` : ''}. Try a different search or filter.
                </p>
                <button
                  className="retry-btn"
                  onClick={() => {
                    setSearch('')
                    setRegion('All')
                  }}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid">
                {filtered.map((country) => (
                  <CountryCard key={country.cca3} country={country} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        Built with React + Vite · Data © Rest Countries
      </footer>
    </div>
  )
}
