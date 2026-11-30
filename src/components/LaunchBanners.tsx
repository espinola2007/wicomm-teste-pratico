
import './LaunchBanners.css'

export default function LaunchBanners() {
  return (
    <section className="launch-section container">
      <h2 className="section-title">
        Potencialize sua saúde com os nossos lançamentos
      </h2>

      <div className="launch-grid">
        <img
          className="launch-main-banner"
          src="/images/banner-mel-capilar.png"
          alt="Linha Mel Capilar. Kit completo com 25% OFF."
          width={556}
          height={681}
          loading="lazy"
        />

        <img
          src="/images/banner-magic-repair.png"
          alt="Linha Magic Repair. Hidratação de auto impacto."
          width={597}
          height={333}
          loading="lazy"
        />

        <img
          src="/images/banner-magic-curly.png"
          alt="Linha Magic Curly. Ideal para fios cacheados, ondulados e crespos."
          width={597}
          height={333}
          loading="lazy"
        />
      </div>
    </section>
  )
}
