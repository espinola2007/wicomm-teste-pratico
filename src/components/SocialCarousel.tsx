
import { useRef } from 'react'
import './SocialCarousel.css'

const posts = [
  {
    image: '/images/social-dia-das-criancas.png',
    alt: 'Feliz Dia das Crianças',
  },
  {
    image: '/images/social-suplementos.png',
    alt: 'Cuide de você para cuidar da sua família',
  },
  {
    image: '/images/social-hidratacao.png',
    alt: 'Hidratação para toda família',
  },
]

export default function SocialCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null)

  function scrollCarousel(direction: 'left' | 'right') {
    const carousel = carouselRef.current

    if (!carousel) return

    const image = carousel.querySelector('img')

    if (!image) return

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0
    const distance = image.offsetWidth + gap

    carousel.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    })
  }

  return (
    <section
      className="social-section container"
      aria-label="Redes sociais"
    >
      <div className="social-description">
        <p>
          Fique por dentro das nossas redes sociais
        </p>

        <a
          href="https://www.instagram.com/amakhaoficial/"
          target="_blank"
          rel="noopener noreferrer"
        >
          @amakhaoficial
        </a>
      </div>

      <div className="social-wrapper">
        <button
          type="button"
          className="social-arrow"
          aria-label="Publicações anteriores"
          onClick={() => scrollCarousel('left')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <div
          className="social-carousel"
          ref={carouselRef}
          tabIndex={0}
          role="region"
          aria-label="Publicações das redes sociais"
        >
          {posts.map((post) => (
            <img
              key={post.image}
              src={post.image}
              alt={post.alt}
              width={249}
              height={249}
              loading="lazy"
            />
          ))}
        </div>

        <button
          type="button"
          className="social-arrow"
          aria-label="Próximas publicações"
          onClick={() => scrollCarousel('right')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  )
}
