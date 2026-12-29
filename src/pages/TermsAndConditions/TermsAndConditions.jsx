import { useLanguage } from '../../hooks/useLanguage'
import { CONTACT_EMAIL } from '../../context/LanguageContext'
import './TermsAndConditions.css'

const SECTIONS = 12

function TermsAndConditions() {
  const { t } = useLanguage()

  return (
    <div className="terms-and-conditions">
      <div className="page-container">
        <h1 className="page-title">{t('termsTitle')}</h1>
        <p className="last-updated">{t('termsLastUpdated')}</p>
        <p className="terms-intro">{t('termsIntro')}</p>

        {Array.from({ length: SECTIONS }, (_, i) => i + 1).map((n) => (
          <section key={n} className="terms-section">
            <h2>{t(`terms${n}Title`)}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{t(`terms${n}Text`)}</p>
          </section>
        ))}

        <section className="terms-section">
          <h2>{t(`terms${SECTIONS + 1}Title`)}</h2>
          <p>
            {t(`terms${SECTIONS + 1}Text`)} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  )
}

export default TermsAndConditions
