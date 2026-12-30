import { useLanguage } from '../../hooks/useLanguage'
import LegalPage from '../../components/LegalPage/LegalPage'
import en from '../../content/legal/privacy.en.md?raw'
import zh from '../../content/legal/privacy.zh.md?raw'

function PrivacyPolicy() {
  const { language } = useLanguage()
  return <LegalPage markdown={language === 'TW' ? zh : en} />
}

export default PrivacyPolicy
