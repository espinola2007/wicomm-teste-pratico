
import { useEffect, useState } from 'react'
import './LimitedOffers.css'

const INITIAL_SECONDS =
  2 * 24 * 60 * 60 +
  12 * 60 * 60 +
  25 * 60 +
  44

export default function LimitedOffers() {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining((previous) => Math.max(previous - 1, 0))
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  const timeUnits = [
    {
      label: 'DIAS',
      value: Math.floor(remaining / 86400),
    },
    {
      label: 'HORAS',
      value: Math.floor((remaining % 86400) / 3600),
    },
    {
      label: 'MINUTOS',
      value: Math.floor((remaining % 3600) / 60),
    },
    {
      label: 'SEGUNDOS',
      value: remaining % 60,
    },
  ]

  return (
    <section className="limited-offers">
      <div className="container offers-content">
        <div className="offers-description">
          <h2>OFERTAS LIMITADAS</h2>
          <p>Produtos com preços imperdíveis</p>
        </div>

        <div
          className="countdown"
          role="timer"
          aria-label="Tempo restante da oferta"
        >
          {timeUnits.map((unit) => (
            <div className="countdown-unit" key={unit.label}>
              <span className="countdown-value">
                {String(unit.value).padStart(2, '0')}
              </span>

              <span className="countdown-label">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
