
import './CareBanners.css'

const banners = [
  {
    image: '/images/banner-home-spa.png',
    alt: 'Crie o seu próprio Home Spa',
  },
  {
    image: '/images/banner-sabonetes.png',
    alt: 'Sabonetes, cremes e esfoliantes para sua rotina de cuidados',
  },
  {
    image: '/images/banner-hidratantes.png',
    alt: 'Cremes hidratantes com fragrâncias Amakha Paris',
  },
  {
    image: '/images/banner-suplementos.png',
    alt: 'Suplementos e vitaminas para o seu dia a dia',
  },
]

export default function CareBanners() {
  return (
    <section className="care-section container">
      <h2 className="section-title">
        Desvende o segredo dos cabelos perfeitos com nosso cronograma capilar
      </h2>

      <div className="care-grid">
        {banners.map((banner) => (
          <img
            key={banner.image}
            src={banner.image}
            alt={banner.alt}
            width={280}
            height={416}
            loading="lazy"
          />
        ))}
      </div>
    </section>
  )
}
