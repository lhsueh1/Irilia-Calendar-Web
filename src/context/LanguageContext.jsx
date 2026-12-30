import { createContext, useState, useEffect } from 'react'

export const LanguageContext = createContext()

const CONTACT_EMAIL = 'irilia1018@gmail.com'

const translations = {
  EN: {
    // Navbar
    appName: 'Irilia Calendar',

    // Home
    homeSubtitle: 'Share your days together',
    appIconAlt: 'Irilia Calendar app icon',
    feature1Title: 'Both of your meals, one calendar',
    feature1Text: 'Every day shows what you’re eating and what they’re eating, side by side. Glance at the month to see which days still need a plan.',
    feature1Alt: 'The calendar for January, with an icon for each person’s meal on every day',
    feature2Title: 'Tap a day to see the plan',
    feature2Text: 'Open any day to see both meals up close, with that day’s shopping lists right underneath.',
    feature2Alt: 'Friday, January 1 opened: tofu noodle soup for one person, Sunday curry for the other, and a shopping list called Soup things',
    feature3Title: 'Cook, eat out, leftovers, or not sure',
    feature3Text: 'Give each meal a type with its own icon and color, so the week reads at a glance. Not decided yet? Mark it “not sure” and come back later. Every meal has its own to-do list, too.',
    feature3Alt: 'A meal’s to-do list with the type menu open: Self cook, Eat out, Leftovers and Not sure',
    feature4Title: 'Shopping lists you both can check off',
    feature4Text: 'Make a list for the weekly shop or the farmers market and give it a date. You both see the same list and tick things off as you go.',
    feature4Alt: 'The To-Dos page with your lists and Leo’s lists, each with a date and the items still left',
    feature5Title: 'Invite someone to the table',
    feature5Text: 'Invite the person you eat with by their email address. Let them edit, or just look, and stop sharing whenever you like. The meals you planned together stay on your calendar.',
    feature5Alt: 'The sharing page: Mia and Leo at the table, with Leo allowed to edit',
    feature6Title: 'Make it yours',
    feature6Text: 'Pick your own colors, meal icons and list backgrounds. The person you share with sees your meal icons and list backgrounds too.',
    feature6Alt: 'Settings with main colors, meal icons and list backgrounds to choose from',
    downloadTitle: 'Ready to plan your meals together?',
    privacyPolicy: 'Privacy Policy',
    termsAndConditions: 'Terms and Conditions',
    contacts: 'About Us',

    // About Us
    contactsTitle: 'About Us',
    contactsIntro: 'We would love to hear from you! Whether you have questions, feedback, or ideas for Irilia Calendar, reach out and we will get back to you as soon as we can.',
    email: 'Email',
  },
  TW: {
    // Navbar
    appName: 'Irilia Calendar',

    // Home
    homeSubtitle: '一起分享每一天',
    appIconAlt: 'Irilia Calendar App 圖示',
    feature1Title: '兩個人的三餐，同一本行事曆',
    feature1Text: '每一天都並排顯示你吃什麼、對方吃什麼。看一眼整個月，就知道哪幾天還沒安排。',
    feature1Alt: '一月的行事曆，每天都有兩個人各自的餐點圖示',
    feature2Title: '點一下就看到當天的安排',
    feature2Text: '打開任何一天，就能看清楚兩個人的餐點，當天的採買清單就在下方。',
    feature2Alt: '打開 1 月 1 日星期五：一人是豆腐湯麵，另一人是週日咖哩，下方有一份採買清單',
    feature3Title: '自己煮、外食、吃剩菜，還是還不確定',
    feature3Text: '為每一餐選擇類型，各有專屬的圖示和顏色，整週的安排一目了然。還沒決定？先標記「還不確定」，之後再回來安排。每一餐也都有自己的待辦清單。',
    feature3Alt: '一餐的待辦清單，打開了類型選單：自己煮、外食、吃剩菜、還不確定',
    feature4Title: '兩個人一起勾選的採買清單',
    feature4Text: '為每週採買或假日市集建立清單，並設定日期。兩個人看到的是同一份清單，買到一項就勾一項。',
    feature4Alt: '待辦頁面，列出你和 Leo 的清單，每份都有日期和還沒買的項目',
    feature5Title: '邀請對面坐的人',
    feature5Text: '用對方的電子郵件邀請一起吃飯的人。可以讓對方編輯，或只能看，隨時都能停止共用，你們一起安排的餐點會留在你的行事曆上。',
    feature5Alt: '共用頁面：Mia 和 Leo 同桌，Leo 可以編輯',
    feature6Title: '打造你的風格',
    feature6Text: '自訂主要顏色、餐點圖示和清單背景。共用的對象也會看到你的餐點圖示和清單背景。',
    feature6Alt: '設定頁面，可以選擇主要顏色、餐點圖示和清單背景',
    downloadTitle: '準備好一起規劃三餐了嗎？',
    privacyPolicy: '隱私權政策',
    termsAndConditions: '服務條款',
    contacts: '關於我們',

    // About Us
    contactsTitle: '關於我們',
    contactsIntro: '歡迎任何問題、回饋或想法，我們會盡快回覆您。',
    email: '信箱',
  }
}

export { CONTACT_EMAIL }

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language')
    return saved || 'EN'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language === 'TW' ? 'zh-Hant' : 'en'
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'EN' ? 'TW' : 'EN')
  }

  const t = (key) => translations[language][key] || key

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
