import { Link } from 'react-router-dom'
import { useLanguage } from '../../hooks/useLanguage'
import PlanIcon from '../../components/PlanIcon/PlanIcon'
import './Home.css'

// A sample two weeks for the calendar illustration: [day, your plan, their plan]
const sampleDays = [
  [1, 'home', 'todo'], [2, null, null], [3, 'out', 'out'], [4, null, 'home'],
  [5, 'todo', null], [6, 'home', 'home'], [7, null, null],
  [8, 'unsure', 'home'], [9, null, null], [10, 'home', null], [11, null, 'out'],
  [12, 'home', 'home'], [13, null, null], [14, 'todo', 'todo'],
]

const planTypes = ['home', 'out', 'todo', 'unsure']

function CalendarArt() {
  const { t } = useLanguage()
  return (
    <div className="art-panel" aria-hidden="true">
      <div className="mini-cal">
        <div className="mini-cal-head">
          {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map((d) => (
            <span key={d}>{t(`day_${d}`)}</span>
          ))}
        </div>
        <div className="mini-cal-grid">
          {sampleDays.map(([n, mine, theirs]) => (
            <div key={n} className={`mini-cal-day ${n === 12 ? 'is-today' : ''}`}>
              <span className="mini-cal-num">{n}</span>
              <span className="mini-cal-plans">
                {mine && <span className="plan-dot dot-me"><PlanIcon type={mine} size={13} /></span>}
                {theirs && <span className="plan-dot dot-them"><PlanIcon type={theirs} size={13} /></span>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TypesArt() {
  const { t } = useLanguage()
  return (
    <div className="art-panel" aria-hidden="true">
      <div className="type-grid">
        {planTypes.map((type) => (
          <div key={type} className="type-tile">
            <PlanIcon type={type} size={56} className={`type-${type}`} />
            <span>{t(`type_${type}`)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ShoppingArt() {
  const { t } = useLanguage()
  return (
    <div className="art-panel" aria-hidden="true">
      <div className="trip-card">
        <div className="trip-head">
          <PlanIcon type="todo" size={22} />
          <span>{t('artTripTitle')}</span>
        </div>
        {['artTrip1', 'artTrip2', 'artTrip3', 'artTrip4'].map((key, i) => (
          <div key={key} className={`trip-row ${i < 2 ? 'is-done' : ''}`}>
            <span className="trip-check" />
            <span>{t(key)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SharingArt() {
  const { t } = useLanguage()
  return (
    <div className="art-panel" aria-hidden="true">
      <div className="share-card">
        <div className="share-row">
          <span className="avatar avatar-me">M</span>
          <span className="share-name">Mia</span>
          <span className="share-role">{t('artYou')}</span>
        </div>
        <div className="share-row">
          <span className="avatar avatar-them">L</span>
          <span className="share-name">Leo</span>
          <span className="share-role">{t('artCanEdit')}</span>
        </div>
        <div className="share-row share-empty">
          <span className="avatar avatar-empty">+</span>
          <span className="share-name">{t('artInvite')}</span>
        </div>
      </div>
    </div>
  )
}

function ColorsArt() {
  return (
    <div className="art-panel" aria-hidden="true">
      <div className="swatch-row">
        {['#4B635F', '#EACAEE', '#CBE3F9', '#BFEBD9', '#FFD6BC', '#DFD5F8'].map((c) => (
          <span key={c} className="swatch" style={{ background: c }} />
        ))}
      </div>
      <div className="swatch-icons">
        {['home', 'out', 'todo', 'unsure'].map((type) => (
          <PlanIcon key={type} type={type} size={40} className={`type-${type}`} />
        ))}
      </div>
    </div>
  )
}

const features = [
  { key: 'feature1', Art: CalendarArt },
  { key: 'feature2', Art: TypesArt },
  { key: 'feature3', Art: ShoppingArt },
  { key: 'feature4', Art: SharingArt },
  { key: 'feature5', Art: ColorsArt },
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
          <div className="title-decoration">
            <PlanIcon type="unsure" size={56} className="title-icon" />
          </div>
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
            {features.map(({ key, Art }, i) => (
              <div key={key} className={`feature-card ${i % 2 ? 'feature-card-reverse' : ''}`}>
                <div className="feature-image">
                  <Art />
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">{t(`${key}Title`)}</h3>
                  <p className="feature-text">{t(`${key}Text`)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Download CTA */}
          <div className="download-section">
            <h3 className="download-title">{t('downloadTitle')}</h3>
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
