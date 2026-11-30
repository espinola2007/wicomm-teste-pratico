
import './Blog.css'

const articles = [
  {
    id: 1,
    image: '/images/blog-dermocosmeticos.png',
    alt: 'Dermocosméticos para os cabelos',
    title: 'Agora é a vez dos dermocosméticos capilares',
    description:
      'Rotina sistemática de cuidados com os cabelos é uma nova tendência de beleza. Há alguns anos, vimos crescer a prática do skin care, rotina de cuidados com a pele do rosto...',
  },
  {
    id: 2,
    image: '/images/blog-bloom.png',
    alt: 'Coleção de perfumes Bloom Amakha Paris',
    title: 'Crie o seu perfume com Bloom Amakha Collection',
    description:
      'Conheça o estojo de perfumes Bloom, lançamento mais recente da Amakha Paris, que, dentre tantos atributos singulares que possui, te permite fazer diferentes combinações de fragrâncias e criar sua assinatura pessoal...',
  },
  {
    id: 3,
    image: '/images/blog-personalidade.png',
    alt: 'Campanha sobre personalidade e perfumaria',
    title:
      'Confiante ou poderosa? Teste sua personalidade e descubra o seu tipo de perfume!',
    description:
      'Desenvolvemos um teste rápido para você descobrir qual sua personalidade feminina: Poderosa, Confiante ou a combinação das duas...',
  },
]

export default function Blog() {
  return (
    <section className="blog-section container">
      <h2 className="section-title">Nosso Blog</h2>

      <div className="blog-grid">
        {articles.map((article) => (
          <article className="blog-card" key={article.id}>
            <img
              src={article.image}
              alt={article.alt}
              width={376}
              height={170}
              loading="lazy"
            />

            <div className="blog-content">
              <h3>{article.title}</h3>

              <p>{article.description}</p>

              <span className="blog-read-more">
                LEIA MAIS
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
