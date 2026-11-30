
import { useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard'
import type { Product } from '../data/products'
import './ProductCarousel.css'

interface ProductCarouselProps {
  title: string
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
  onAddToCart: (product: Product) => void
}

export default function ProductCarousel({
  title,
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
}: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeDot, setActiveDot] = useState(0)
  const [canScroll, setCanScroll] = useState(false)

useEffect(() => {
  const carousel = carouselRef.current

  if (!carousel) return

  function updateScroll() {
    if (!carousel) return

    setCanScroll(
      carousel.scrollWidth > carousel.clientWidth
    )
  }

  const observer = new ResizeObserver(updateScroll)

  observer.observe(carousel)
  updateScroll()

  return () => observer.disconnect()
}, [products])
  function scrollCarousel(direction: 'left' | 'right') {
    const carousel = carouselRef.current

    if (!carousel) return

    const card = carousel.querySelector<HTMLElement>('.product-card')

    if (!card) return

    const gap = parseFloat(getComputedStyle(carousel).columnGap) || 0
    const scrollAmount = card.offsetWidth + gap

    carousel.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    })
  }

  function goToPosition(index: number) {
    const carousel = carouselRef.current

    if (!carousel) return

    const maxScroll = carousel.scrollWidth - carousel.clientWidth

    carousel.scrollTo({
      left: (maxScroll / 3) * index,
      behavior: 'smooth',
    })
  }

  function handleScroll() {
    const carousel = carouselRef.current

    if (!carousel) return

    const maxScroll = carousel.scrollWidth - carousel.clientWidth

    if (maxScroll <= 0) {
      setActiveDot(0)
      return
    }

    setActiveDot(
      Math.round((carousel.scrollLeft / maxScroll) * 3)
    )
  }

  return (
    <section className="product-section container">
      <h2 className="section-title">{title}</h2>

      <div className="carousel-wrapper">
        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          aria-label="Produtos anteriores"
          onClick={() => scrollCarousel('left')}
          disabled={!canScroll}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m15 5-7 7 7 7" />
          </svg>
        </button>

        <div
          className="product-carousel"
          ref={carouselRef}
          role="region"
          aria-label={title}
          tabIndex={0}
          onScroll={handleScroll}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          aria-label="Próximos produtos"
          onClick={() => scrollCarousel('right')}
          disabled={!canScroll}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="m9 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="carousel-dots">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            type="button"
            className={`carousel-dot ${
              activeDot === index ? 'active' : ''
            }`}
            aria-label={`Ir para posição ${index + 1}`}
            aria-pressed={activeDot === index}
            onClick={() => goToPosition(index)}
            disabled={!canScroll}
          />
        ))}
      </div>
    </section>
  )
}
