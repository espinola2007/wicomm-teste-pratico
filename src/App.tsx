
import { useState } from 'react'
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import LimitedOffers from './components/LimitedOffers'
import Benefits from './components/Benefits'
import ProductCarousel from './components/ProductCarousel'
import LaunchBanners from './components/LaunchBanners'
import CareBanners from './components/CareBanners'
import InstitutionalBanners from './components/InstitutionalBanners'
import Blog from './components/Blog'
import Causes from './components/Causes'
import SocialCarousel from './components/SocialCarousel'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import MiniCart from './components/MiniCart'
import { products } from './data/products'
import type { Product } from './data/products'
import './App.css'

interface CartItem {
  product: Product
  quantity: number
}

function App() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  function toggleFavorite(id: number) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id]
    )
  }

  function addToCart(product: Product) {
    setCart((previous) => {
      const existingItem = previous.find(
        (item) => item.product.id === product.id
      )

      if (existingItem) {
        return previous.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previous, { product, quantity: 1 }]
    })
  }


function increaseQuantity(id: number) {
  setCart((previous) =>
    previous.map((item) =>
      item.product.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  )
}

function decreaseQuantity(id: number) {
  setCart((previous) =>
    previous.map((item) =>
      item.product.id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    )
  )
}

function removeFromCart(id: number) {
  setCart((previous) =>
    previous.filter((item) => item.product.id !== id)
  )
}


  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  return (
    <>
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <HeroBanner />
        <LimitedOffers />
        <Benefits />

        <ProductCarousel
          title="Os Preferidos da Amakha Paris"
          products={products}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
        />

        <LaunchBanners />

        <ProductCarousel
          title="Perfumes que despertam emoções: Experimente a magia da Amakha Paris"
          products={products}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
        />

        <CareBanners />

        <ProductCarousel
          title="Sua rotina de beleza e bem estar para brilhar todos os dias"
          products={products}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
        />

        <InstitutionalBanners />
        <Blog />
        <Causes />
        <SocialCarousel />
        <Newsletter />

        <span hidden>{cartCount}</span>
      </main>
        <Footer />


      <MiniCart
      isOpen={isCartOpen}
      items={cart}
      onClose={() => setIsCartOpen(false)}
      onIncrease={increaseQuantity}
      onDecrease={decreaseQuantity}
      onRemove={removeFromCart}
      />


    </>
   )
}

export default App
