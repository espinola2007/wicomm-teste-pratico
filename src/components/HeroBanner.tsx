
import './HeroBanner.css'

export default function HeroBanner() {
  return (
    <section className="hero-banner" aria-label="Campanha promocional">
      <img
        src="/images/banner-principal.png"
        alt="Compre um perfume de 100ml e ganhe um perfume de bolso. Campanha Outubro Rosa."
        width={1280}
        height={372}
        fetchPriority="high"
      />
    </section>
  )
}

