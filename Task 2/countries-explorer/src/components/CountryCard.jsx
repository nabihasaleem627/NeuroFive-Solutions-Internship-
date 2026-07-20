export default function CountryCard({ country }) {
  const population = country.population?.toLocaleString('en-US') ?? '—'
  const capital = country.capital?.[0] ?? 'No capital'
  const flagAlt = country.flags?.alt || `Flag of ${country.name.common}`

  return (
    <article className="card">
      <img
        className="card-flag"
        src={country.flags?.png}
        alt={flagAlt}
        loading="lazy"
      />
      <div className="card-body">
        <h2 className="card-title">{country.name.common}</h2>
        <p className="card-row">
          <span className="label">Capital:</span> {capital}
        </p>
        <p className="card-row">
          <span className="label">Population:</span> {population}
        </p>
        <span className="card-region">{country.region}</span>
      </div>
    </article>
  )
}
