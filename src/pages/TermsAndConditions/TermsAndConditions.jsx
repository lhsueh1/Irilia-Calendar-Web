import { useLanguage } from '../../hooks/useLanguage'
import LegalPage from '../../components/LegalPage/LegalPage'
import en from '../../content/legal/terms.en.md?raw'
import zh from '../../content/legal/terms.zh.md?raw'

function TermsAndConditions() {
  const { language } = useLanguage()
  return <LegalPage markdown={language === 'TW' ? zh : en} />
}

export default TermsAndConditions
