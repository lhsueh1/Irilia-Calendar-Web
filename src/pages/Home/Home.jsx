import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import './Home.css'

// Screens from the app's design, at 2x (780 x 1688)
const features = [
  { key: 'feature1', src: '/screens/calendar.webp' },
  { key: 'feature2', src: '/screens/day.webp' },
  { key: 'feature3', src: '/screens/types.webp' },
  { key: 'feature4', src: '/screens/lists.webp' },
  { key: 'feature5', src: '/screens/sharing.webp' },
  { key: 'feature6', src: '/screens/settings.webp' },
]

function Home() {
  const { t } = useLanguage()

  return (
    <div className="home">
      {/* Floating decorative elements - full page */}
      <div className="decorative-elements" aria-hidden="true">
        <svg className="floating-leaf leaf-1" viewBox="0 0 40 40" fill="none">
          <path d="M20 2C20 2 35 15 35 25C35 32 28 38 20 38C12 38 5 32 5 25C5 15 20 2 20 2Z" fill="currentColor"/>
          <path d="M20 8V32M20 18C16 18 12 22 12 26" stroke="var(--off-white)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <svg className="floating-leaf leaf-2" viewBox="0 0 40 40" fill="none">
          <path d="M20 2C20 2 35 15 35 25C35 32 28 38 20 38C12 38 5 32 5 25C5 15 20 2 20 2Z" fill="currentColor"/>
          <path d="M20 8V32M20 18C16 18 12 22 12 26" stroke="var(--off-white)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <svg className="floating-leaf leaf-3" viewBox="0 0 40 40" fill="none">
          <path d="M20 2C20 2 35 15 35 25C35 32 28 38 20 38C12 38 5 32 5 25C5 15 20 2 20 2Z" fill="currentColor"/>
          <path d="M20 8V32M20 18C16 18 12 22 12 26" stroke="var(--off-white)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <svg className="floating-leaf leaf-4" viewBox="0 0 40 40" fill="none">
          <path d="M20 2C20 2 35 15 35 25C35 32 28 38 20 38C12 38 5 32 5 25C5 15 20 2 20 2Z" fill="currentColor"/>
          <path d="M20 8V32M20 18C16 18 12 22 12 26" stroke="var(--off-white)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <svg className="floating-leaf leaf-5" viewBox="0 0 40 40" fill="none">
          <path d="M20 2C20 2 35 15 35 25C35 32 28 38 20 38C12 38 5 32 5 25C5 15 20 2 20 2Z" fill="currentColor"/>
          <path d="M20 8V32M20 18C16 18 12 22 12 26" stroke="var(--off-white)" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-circle circle-4"></div>
        <div className="floating-circle circle-5"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="home-card">
          <img
            src="/app-icon-512.png"
            alt={t('appIconAlt')}
            className="hero-icon"
            width="512"
            height="512"
          />
          <h1 className="home-title">{t('appName')}</h1>
          <p className="home-subtitle">{t('homeSubtitle')}</p>

          {/* Decorative divider */}
          <div className="section-divider">
            <svg className="divider-leaf" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2C12 2 19 8 19 14C19 18 16 22 12 22C8 22 5 18 5 14C5 8 12 2 12 2Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </section>

      {/* App Intro Section */}
      <section className="intro-section">
        <div className="intro-container">
          <div className="feature-grid">
            {features.map(({ key, src }, i) => (
              <div key={key} className={`feature-card ${i % 2 ? 'feature-card-reverse' : ''}`}>
                <div className="feature-image">
                  <img
                    src={src}
                    alt={t(`${key}Alt`)}
                    className="screenshot-img"
                    width="780"
                    height="1688"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="feature-content">
                  <h2 className="feature-title">{t(`${key}Title`)}</h2>
                  <p className="feature-text">{t(`${key}Text`)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Download CTA */}
          <div className="download-section">
            <h2 className="download-title">{t('downloadTitle')}</h2>
            <div className="download-buttons">
              <a href="#" className="download-button">
                <img src="/app-store-badge.svg" alt="Download on the App Store" className="store-badge" />
              </a>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="home-buttons bottom-buttons">
            <Link to="/privacy" className="home-button">
              <span className="button-icon">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M10 2L3 6v6c0 4 3 7 7 8 4-1 7-4 7-8V6l-7-4z" />
                </svg>
              </span>
              {t('privacyPolicy')}
            </Link>
            <Link to="/terms" className="home-button">
              <span className="button-icon">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M4 2h12a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1zm2 3v2h8V5H6zm0 4v2h8V9H6zm0 4v2h5v-2H6z" />
                </svg>
              </span>
              {t('termsAndConditions')}
            </Link>
            <Link to="/about" className="home-button">
              <span className="button-icon">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zm0 3a2 2 0 110 4 2 2 0 010-4zm0 4a1 1 0 011 1v4a1 1 0 11-2 0v-4a1 1 0 011-1z" />
                </svg>
              </span>
              {t('contacts')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
