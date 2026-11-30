
import './Footer.css'

const institutionalLinks = [
  'Quem Somos',
  'Mapa do Site',
]

const representativeLinks = [
  'Já sou Consultor',
  'Quero Ser Consultor',
  'Encontre um Consultor',
]

const helpLinks = [
  'Como comprar',
  'Política de Privacidade',
  'Política de Entrega',
  'Trocas Devoluções/Reembolsos',
]

const paymentImages = [
  'formas-pagamento1.png',
  'formas-pagamento2.png',
  'formas-pagamento3.png',
  'formas-pagamento4.png',
  'formas-pagamento5.png',
  'formas-pagamento6.png',
  'formas-pagamento7.png',
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <img
              className="footer-logo"
              src="/images/logo-rodape.png"
              alt="Amakha Paris"
            />

            <div className="footer-social">
              <span aria-label="Facebook">f</span>
              <span aria-label="YouTube">▶</span>

              <a
                href="https://www.instagram.com/amakhaoficial/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Amakha Paris"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>
            </div>

            <p>
              O nome Amakha tem origem no idioma Zulu,
              uma das 11 línguas oficiais da África do Sul.
            </p>

            <span className="footer-more">Ver mais</span>
          </div>

          <div className="footer-column">
            <h3>INSTITUCIONAL</h3>

            <ul>
              {institutionalLinks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>REPRESENTANTE</h3>

            <ul>
              {representativeLinks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <img
              className="footer-certification"
              src="/images/selo-certificacao.png"
              alt="Selo Premium Quality International"
              width={72}
              height={72}
              loading="lazy"
            />
          </div>

          <div className="footer-column">
            <h3>AJUDA</h3>

            <ul>
              {helpLinks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>ATENDIMENTO</h3>

            <p>(11) 2388-8203</p>
            <small>Custo de ligação local</small>

            <p className="footer-email">
              suporte@amakhaparis.com.br
            </p>
          </div>

          <div className="footer-column">
            <h3>ONDE ESTAMOS</h3>

            <ul className="footer-locations">
              <li>Sede — São Bernardo do Campo - SP</li>
              <li>Filial Manaus</li>
              <li>Filial Belém</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="footer-payments">
            <h3>FORMAS DE PAGAMENTO:</h3>

            <div className="payment-images">
              {paymentImages.map((image, index) => (
                <img
                  key={image}
                  src={`/images/${image}`}
                  alt={`Forma de pagamento ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </div>

          <div className="footer-partners">
            <img
              src="/images/logo-wicomm.png"
              alt="Wicomm"
              loading="lazy"
            />

            <img
              src="/images/logo-vtex.png"
              alt="VTEX"
              loading="lazy"
            />
          </div>
        </div>

      </div>
    </footer>
  )
}
