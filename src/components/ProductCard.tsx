
import type { Product } from '../data/products'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onAddToCart: (product: Product) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-area">
        <span className="product-discount">
          {product.discount}%
        </span>

        <button
          type="button"
          className={`product-favorite ${isFavorite ? 'active' : ''}`}
          aria-label={`${isFavorite ? 'Remover dos' : 'Adicionar aos'} favoritos: ${product.imageAlt}`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
        </button>

        <img
          className="product-image"
          src={product.image}
          alt={product.imageAlt}
          width={170}
          height={170}
          loading="lazy"
        />

        <button
          type="button"
          className="product-buy"
          onClick={() => onAddToCart(product)}
          aria-label={`Comprar ${product.imageAlt}`}
        >
          COMPRAR
        </button>
      </div>

      <div className="product-benefits">
        {product.specialOffer && (
          <>
            <span className="product-coupon">
              CUPOM COM 15%OFF
            </span>

            <span className="product-consumer-day">
              DIA DO CONSUMIDOR
            </span>
          </>
        )}

        {product.freeShipping && (
          <span className="product-shipping">
            FRETE GRATIS
          </span>
        )}
      </div>

      <h3 className="product-name">
        {product.name}
      </h3>

      <div className="product-prices">
        <div className="product-price-row">
          <del className="product-original-price">
            R$ {product.originalPrice}
          </del>

          <strong className="product-current-price">
            R$ {product.price}
          </strong>
        </div>

        <p className="product-installments">
          {product.installments}
        </p>
      </div>
    </article>
  )
}
