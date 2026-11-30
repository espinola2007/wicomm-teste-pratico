
import './Causes.css'

const causes = [
  {
    id: 1,
    image: '/images/causa-pontos-apoio.png',
    title: 'Pontos de Apoio',
    description:
      'Em todo o Brasil, você encontra Pontos de Apoio para adquirir os produtos. E você também pode ser o empreendedor de um deles.',
  },
  {
    id: 2,
    image: '/images/causa-divas.png',
    title: 'Empreendedorismo',
    description:
      'O Projeto Divas possibilita que as mulheres tenham total independência financeira com uma visão empreendedora.',
  },
  {
    id: 3,
    image: '/images/causa-amakha-social.png',
    title: 'Amakha Social',
    description:
      'Ajudar o próximo é e sempre será um dos pilares da Amakha Paris. O projeto social é vital para a nossa empresa.',
  },
]

export default function Causes() {
  return (
    <section className="causes-section">
      <div className="container">
        <h2 className="section-title">Nossas Causas</h2>

        <div className="causes-grid">
          {causes.map((cause) => (
            <article className="cause-card" key={cause.id}>
              <img
                src={cause.image}
                alt={cause.title}
                width={130}
                height={130}
                loading="lazy"
              />

              <h3>{cause.title}</h3>

              <p>{cause.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
