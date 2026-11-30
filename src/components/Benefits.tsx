
import './Benefits.css'

export default function Benefits() {
  return (
    <section className="benefits" aria-label="Benefícios da loja">
      <ul className="benefits-list container">

        <li className="benefit-item">
          <span className="benefit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 2 22 12 12 22 2 12Z" />
              <path d="m5 9 4 4a4 4 0 0 0 6 0l4-4" />
              <path d="m5 15 4-4a4 4 0 0 1 6 0l4 4" />
            </svg>
          </span>
          <p><strong>3%OFF</strong> no PIX</p>
        </li>

        <li className="benefit-item">
          <span className="benefit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 5h13v13H2z" />
              <path d="M15 10h4l3 4v4h-7" />
              <circle cx="6" cy="19" r="2" fill="white" />
              <circle cx="18" cy="19" r="2" fill="white" />
            </svg>
          </span>
          <p>
            <strong>FRETE GRÁTIS</strong>
            <br />
            acima R$149,90
          </p>
        </li>

        <li className="benefit-item">
          <span className="benefit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 9h20M5 15h5" />
            </svg>
          </span>
          <p>
            Parcele em até
            <br />
            <strong>6X SEM JUROS</strong>
          </p>
        </li>

        <li className="benefit-item">
          <span className="benefit-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 9h18l-2-6H5L3 9Z" />
              <path d="M4 9v12h16V9M9 21v-7h6v7" />
              <path d="M3 9c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0" />
            </svg>
          </span>
          <p>Nossas <strong>LOJAS</strong></p>
        </li>

      </ul>
    </section>
  )
}
