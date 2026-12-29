import { useLanguage } from '../../hooks/useLanguage'
import { CONTACT_EMAIL } from '../../context/LanguageContext'
import './PrivacyPolicy.css'

const SECTIONS = 7

function PrivacyPolicy() {
  const { t } = useLanguage()

  return (
    <div className="privacy-policy">
      <div className="page-container">
        <h1 className="page-title">{t('privacyTitle')}</h1>
        <p className="last-updated">{t('privacyLastUpdated')}</p>
        <p className="policy-intro">{t('privacyIntro')}</p>

        {Array.from({ length: SECTIONS }, (_, i) => i + 1).map((n) => (
          <section key={n} className="policy-section">
            <h2>{t(`privacy${n}Title`)}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{t(`privacy${n}Text`)}</p>
          </section>
        ))}

        <section className="policy-section">
          <h2>{t(`privacy${SECTIONS + 1}Title`)}</h2>
          <p>
            {t(`privacy${SECTIONS + 1}Text`)} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </section>
      </div>
    </div>
  )
}

export default PrivacyPolicy
