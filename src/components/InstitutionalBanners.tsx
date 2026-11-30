
import './InstitutionalBanners.css'

export default function InstitutionalBanners() {
  return (
    <section
      className="institutional-banners container"
      aria-label="Campanhas institucionais"
    >
      <img
        src="/images/banner-independencia.png"
        alt="Na Amakha Paris você conquista sua independência financeira com baixo investimento."
        width={575}
        height={333}
        loading="lazy"
      />

      <img
        src="/images/banner-institucional.png"
        alt="Campanha institucional Amakha Paris."
        width={572}
        height={331}
        loading="lazy"
      />
    </section>
  )
}
