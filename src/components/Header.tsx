import { useState } from 'react'
import './Header.css'

const categories = [
  'PERFUMARIA',
  'CABELOS',
  'CORPO E BANHO',
  'ROSTO',
  'NUTRICIONAL',
  'REVENDA',
]


const categoryOptions: Record<string, string[]> = {
  PERFUMARIA: [
    'Perfumes femininos',
    'Perfumes masculinos',
  ],
  CABELOS: [
    'Shampoos',
    'Condicionadores',
    'Cronograma capilar',
  ],
  'CORPO E BANHO': [
    'Hidratantes',
    'Sabonetes',
    'Home Spa',
  ],
  ROSTO: [
    'Cuidados faciais',
  ],
  NUTRICIONAL: [
    'Suplementos',
  ],
  REVENDA: [
    'Já sou Consultor',
    'Quero Ser Consultor',
    'Encontre um Consultor',
  ],
}

interface HeaderProps {
  cartCount: number
  onOpenCart: () => void
}

export default function Header({
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [openCategory, setOpenCategory] = useState<string | null>(null)

  function toggleCategory(category: string) {
    setOpenCategory((previous) =>
    previous === category ? null : category
  )
}

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <span className="announcement-title">
          SEMANA DO <strong>CONSUMIDOR</strong>
        </span>

        <span className="announcement-star" aria-hidden="true">
          ✦
        </span>

        <span className="announcement-shipping">
          FRETE GRÁTIS EM COMPRAS ACIMA DE 199,90 R$
        </span>
      </div>

      <div className="header-content container">
        <div className="header-main">
          <a href="./" className="header-logo">
            <img
            src="/images/logo-amakha.png"
            alt="Amakha Paris"
            width={108}
            height={54}
          />
          </a>

          <form
            className="header-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="search"
              id="product-search"
              name="search"
              placeholder="Qual produto você procura?"
              aria-label="Pesquisar produtos"
            />

            <button type="submit" aria-label="Pesquisar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 5 5" />
              </svg>
            </button>
          </form>

          <button className="header-account" type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="9" r="3" />
              <path d="M6 19v-1a6 6 0 0 1 12 0v1" />
            </svg>

            <span>
              <strong>MINHA CONTA</strong>
              <small>Entre ou cadastre-se</small>
            </span>
          </button>

          <button
            className="header-icon"
            type="button"
            aria-label="Favoritos"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
            </svg>
          </button>

          <button
            className="header-icon cart-button"
            type="button"
            aria-label="Abrir carrinho"
            onClick={onOpenCart}
          >

            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="4" y="7" width="16" height="14" rx="2" />
              <path d="M8 9V6a4 4 0 0 1 8 0v3" />
            </svg>

            <span className="cart-count">{cartCount}</span>
          </button>
        </div>

        <nav className="header-navigation" aria-label="Categorias">
          <ul>
            {categories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className={
                    category === 'REVENDA'
                      ? 'category-button resale-button'
                      : 'category-button'
                  }
                  onClick={() => toggleCategory(category)}
                  aria-expanded={openCategory === category}
                >
                  {category}

                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="m4 6 4 4 4-4" />
                  </svg>
                </button>

                  {openCategory === category && (
                        <ul className="category-dropdown">
                        {categoryOptions[category]?.map((option) => (
                        <li key={option}>{option}</li>
                    ))}
              </ul>
            )}

              </li>
            ))}

            <li>
              <button type="button" className="promotions-button">
                <span aria-hidden="true">%</span>
                PROMOÇÕES
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
