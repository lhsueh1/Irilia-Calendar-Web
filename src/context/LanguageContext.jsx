import { createContext, useState, useEffect } from 'react'

export const LanguageContext = createContext()

const CONTACT_EMAIL = 'irilia1018@gmail.com'

const translations = {
  EN: {
    // Navbar
    appName: 'Irilia Calendar',

    // Home
    homeSubtitle: 'Share your days together',
    feature1Title: 'One calendar for the two of you',
    feature1Text: 'Your plans and theirs sit side by side on the same calendar. Glance at any day to see who’s doing what, and what still needs a plan.',
    feature2Title: 'Sort your plans at a glance',
    feature2Text: 'Give each plan a type with its own icon and color, so the whole week reads at a glance. Not decided yet? Mark it “not sure” and come back to it later.',
    feature3Title: 'Lists you both can check off',
    feature3Text: 'Make checklists for errands, trips, or anything else, and give them a date. You both see the same list, so you can tick things off as you go.',
    feature4Title: 'Invite someone to share with',
    feature4Text: 'Send an invite by email and plan the same calendar together. Let them edit, or just look, and stop sharing whenever you like.',
    feature5Title: 'Make it yours',
    feature5Text: 'Choose your own colors, icons, and list backgrounds. The person you share with sees your icons too, so every day feels like the two of you.',
    downloadTitle: 'Ready to plan your days together?',
    privacyPolicy: 'Privacy Policy',
    termsAndConditions: 'Terms and Conditions',
    contacts: 'About Us',

    // Illustrations
    day_mon: 'M', day_tue: 'T', day_wed: 'W', day_thu: 'T', day_fri: 'F', day_sat: 'S', day_sun: 'S',
    type_home: 'At home',
    type_out: 'Going out',
    type_todo: 'To do',
    type_unsure: 'Not sure',
    artTripTitle: 'Saturday errands',
    artTrip1: 'Pick up the package',
    artTrip2: 'Return library books',
    artTrip3: 'Buy a birthday card',
    artTrip4: 'Call the plumber',
    artYou: 'You',
    artCanEdit: 'Can edit',
    artInvite: 'Invite someone',

    // Privacy Policy
    privacyTitle: 'Privacy Policy',
    privacyLastUpdated: 'Last Updated: December 29, 2026',
    privacyIntro: 'Irilia Calendar ("we," "our," or "us") respects your privacy. This Privacy Policy explains what information we collect, how we use it, and the choices you have when you use the Irilia Calendar mobile application (the "App").',
    privacy1Title: '1. Information We Collect',
    privacy1Text: '• Account Information: When you sign in with Google or with email, we receive your name, email address, and a unique account identifier.\n• Calendar Content: Plans, types, lists, list items, and dates you create in the App.\n• Sharing Information: The email addresses of people you invite, and the role you give them (can edit or can only look).\n• App Settings: Your color, icon, and list background choices.\n\nWe do not sell your personal information, and we do not use it for advertising.',
    privacy2Title: '2. How We Use Your Information',
    privacy2Text: 'We use your information only to run the App:\n\n• To sign you in and keep your account secure.\n• To store your calendar and keep it in sync across your devices.\n• To show your shared calendar to the people you invite.\n• To send the invitations you ask us to send.\n• To answer you when you contact us.',
    privacy3Title: '3. Sharing With Others',
    privacy3Text: 'When you share your calendar, the people you invite can see your plans and lists, along with your name, icons, and list backgrounds. People with the "can edit" role can also change them. You can stop sharing at any time; the plans you made together stay on your calendar.\n\nWe do not share your information with anyone else, except service providers that host and run the App for us, or when required by law.',
    privacy4Title: '4. Data Storage and Security',
    privacy4Text: 'Your data is stored with cloud service providers so that it can sync between devices and people you share with. Data is encrypted in transit. We take reasonable measures to protect your information, but no method of storage or transmission is completely secure.',
    privacy5Title: '5. Your Rights',
    privacy5Text: 'You have control over your data:\n\n• Access and Edit: View and change your calendar in the App at any time.\n• Delete: Delete plans and lists at any time.\n• Stop Sharing: Remove anyone from your calendar at any time.\n• Delete Your Account: Contact us to delete your account and the data tied to it.',
    privacy6Title: '6. Children’s Privacy',
    privacy6Text: 'The App is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.',
    privacy7Title: '7. Changes to This Policy',
    privacy7Text: 'We may update this Privacy Policy from time to time. We will let you know about material changes through the App or by email. Continued use of the App after changes means you accept the updated policy.',
    privacy8Title: '8. Contact Us',
    privacy8Text: 'If you have any questions about this Privacy Policy or your data, please contact us at',

    // Terms
    termsTitle: 'Terms and Conditions',
    termsLastUpdated: 'Last Updated: December 29, 2026',
    termsIntro: 'Welcome to Irilia Calendar! These Terms and Conditions ("Terms") govern your use of the Irilia Calendar mobile application (the "App"). By downloading, installing, or using the App, you agree to these Terms. If you do not agree, please do not use the App.',
    terms1Title: '1. Acceptance of Terms',
    terms1Text: 'By using Irilia Calendar, you confirm that you have read, understood, and agree to these Terms and our Privacy Policy.',
    terms2Title: '2. Your Account',
    terms2Text: 'You need an account to use the App. You are responsible for keeping your sign-in details secure and for everything that happens under your account. Please tell us right away if you think someone else has used your account.',
    terms3Title: '3. License to Use',
    terms3Text: 'Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to use the App on your personal devices for personal, non-commercial purposes. You may not:\n\n• Modify, adapt, or create derivative works of the App.\n• Reverse engineer, decompile, or disassemble the App.\n• Remove or alter any copyright, trademark, or proprietary notices.\n• Use the App for any illegal or unauthorized purpose.\n• Distribute, sublicense, or transfer the App to third parties.',
    terms4Title: '4. Shared Calendars',
    terms4Text: 'When you invite someone to your calendar, you choose what they can do. Editors can add, change, and delete plans and lists on the shared calendar. Only invite people you trust. You can stop sharing at any time. You are responsible for the content you add to a shared calendar.',
    terms5Title: '5. Acceptable Use',
    terms5Text: 'You agree not to use the App to send unwanted invitations, to harass others, or in any way that could damage, disable, overburden, or impair the App or interfere with anyone else’s use of it.',
    terms6Title: '6. Intellectual Property',
    terms6Text: 'The App, including its design, code, graphics, and trademarks, belongs to Irilia Calendar and its licensors. You keep ownership of the content you create in the App. Fonts used in the App are licensed under the SIL Open Font License 1.1.',
    terms7Title: '7. Disclaimer of Warranties',
    terms7Text: 'THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. We do not warrant that the App will be uninterrupted, secure, or error-free.',
    terms8Title: '8. Limitation of Liability',
    terms8Text: 'TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL IRILIA CALENDAR, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF DATA, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE APP.',
    terms9Title: '9. Changes to Terms',
    terms9Text: 'We may change these Terms at any time. We will let you know about material changes through the App or by email. Continued use of the App after changes means you accept the revised Terms.',
    terms10Title: '10. Termination',
    terms10Text: 'We may suspend or end your access to the App if you break these Terms. You may stop using the App and ask us to delete your account at any time.',
    terms11Title: '11. Governing Law',
    terms11Text: 'These Terms are governed by the laws of the United States and the State of California, without regard to conflict of law provisions.',
    terms12Title: '12. Apple App Store',
    terms12Text: 'If you download the App from the Apple App Store, you acknowledge that:\n\n• These Terms are between you and Irilia Calendar, not Apple.\n• Apple has no obligation to provide maintenance or support for the App.\n• Apple is not responsible for any product warranties or claims relating to the App.\n• Apple is a third-party beneficiary of these Terms and may enforce them.',
    terms13Title: '13. Contact Us',
    terms13Text: 'If you have any questions about these Terms, please contact us at',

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
    feature1Title: '兩個人共用一本行事曆',
    feature1Text: '你和對方的計畫並排顯示在同一本行事曆上。隨時看一眼，就知道誰在做什麼，哪些還沒安排。',
    feature2Title: '計畫分類一目了然',
    feature2Text: '為每個計畫選擇類型，搭配專屬的圖示和顏色，整週的安排一目了然。還沒決定？先標記「不確定」，之後再回來安排。',
    feature3Title: '一起勾選的清單',
    feature3Text: '為待辦事項、旅行或任何事情建立清單，並設定日期。兩個人看到的是同一份清單，完成一項就勾一項。',
    feature4Title: '邀請想一起分享的人',
    feature4Text: '透過電子郵件寄出邀請，一起規劃同一本行事曆。可以讓對方編輯，或只能查看，隨時都能停止共用。',
    feature5Title: '打造你的風格',
    feature5Text: '自訂主色、圖示和清單背景。共用的對象也會看到你的圖示，讓每一天都有你們的樣子。',
    downloadTitle: '準備好一起規劃每一天了嗎？',
    privacyPolicy: '隱私權政策',
    termsAndConditions: '服務條款',
    contacts: '關於我們',

    // Illustrations
    day_mon: '一', day_tue: '二', day_wed: '三', day_thu: '四', day_fri: '五', day_sat: '六', day_sun: '日',
    type_home: '在家',
    type_out: '出門',
    type_todo: '待辦',
    type_unsure: '不確定',
    artTripTitle: '週六待辦',
    artTrip1: '領包裹',
    artTrip2: '還圖書館的書',
    artTrip3: '買生日卡片',
    artTrip4: '打給水電師傅',
    artYou: '你',
    artCanEdit: '可編輯',
    artInvite: '邀請其他人',

    // Privacy Policy
    privacyTitle: '隱私權政策',
    privacyLastUpdated: '最後更新日期：2026 年 12 月 29 日',
    privacyIntro: 'Irilia Calendar（「我們」）尊重您的隱私。本隱私權政策說明當您使用 Irilia Calendar 行動應用程式（「本 App」）時，我們收集哪些資訊、如何使用，以及您擁有的選擇。',
    privacy1Title: '1. 我們收集的資訊',
    privacy1Text: '• 帳號資訊：當您使用 Google 或電子郵件登入時，我們會取得您的姓名、電子郵件地址和唯一的帳號識別碼。\n• 行事曆內容：您在 App 中建立的計畫、類型、清單、清單項目和日期。\n• 共用資訊：您邀請的人的電子郵件地址，以及您給予的權限（可編輯或僅能查看）。\n• App 設定：您選擇的顏色、圖示和清單背景。\n\n我們不會出售您的個人資訊，也不會將其用於廣告。',
    privacy2Title: '2. 我們如何使用您的資訊',
    privacy2Text: '我們僅將您的資訊用於提供 App 服務：\n\n• 讓您登入並保護帳號安全。\n• 儲存您的行事曆，並在您的裝置間同步。\n• 讓您邀請的人看到共用行事曆。\n• 寄送您要求的邀請。\n• 回覆您的聯絡。',
    privacy3Title: '3. 與他人共用',
    privacy3Text: '當您共用行事曆時，受邀者可以看到您的計畫和清單，以及您的姓名、圖示和清單背景。擁有「可編輯」權限的人也可以修改這些內容。您可以隨時停止共用；你們一起安排的計畫會保留在您的行事曆上。\n\n除了為我們代管及營運 App 的服務供應商，或法律要求的情況外，我們不會與任何人分享您的資訊。',
    privacy4Title: '4. 資料儲存與安全',
    privacy4Text: '您的資料儲存於雲端服務供應商，以便在裝置之間以及與共用對象同步。資料在傳輸時經過加密。我們採取合理措施保護您的資訊，但沒有任何儲存或傳輸方式是絕對安全的。',
    privacy5Title: '5. 您的權利',
    privacy5Text: '您可以掌控自己的資料：\n\n• 存取與編輯：隨時在 App 中查看和修改您的行事曆。\n• 刪除：隨時刪除計畫和清單。\n• 停止共用：隨時將任何人移出您的行事曆。\n• 刪除帳號：聯絡我們以刪除您的帳號及相關資料。',
    privacy6Title: '6. 兒童隱私',
    privacy6Text: '本 App 不適用於 13 歲以下的兒童。我們不會有意收集 13 歲以下兒童的個人資訊。',
    privacy7Title: '7. 本政策的變更',
    privacy7Text: '我們可能會不時更新本隱私權政策。如有重大變更，我們會透過 App 或電子郵件通知您。變更後繼續使用 App 即表示您接受更新後的政策。',
    privacy8Title: '8. 聯絡我們',
    privacy8Text: '如果您對本隱私權政策或您的資料有任何疑問，請透過以下方式聯絡我們：',

    // Terms
    termsTitle: '服務條款',
    termsLastUpdated: '最後更新日期：2026 年 12 月 29 日',
    termsIntro: '歡迎使用 Irilia Calendar！本服務條款（「條款」）規範您對 Irilia Calendar 行動應用程式（「本 App」）的使用。下載、安裝或使用本 App，即表示您同意本條款。如果您不同意，請勿使用本 App。',
    terms1Title: '1. 條款接受',
    terms1Text: '使用 Irilia Calendar，即表示您確認已閱讀、理解並同意本條款及我們的隱私權政策。',
    terms2Title: '2. 您的帳號',
    terms2Text: '使用本 App 需要帳號。您有責任保護登入資訊的安全，並對帳號下發生的一切行為負責。如果您認為有他人使用了您的帳號，請立即通知我們。',
    terms3Title: '3. 使用授權',
    terms3Text: '在您遵守本條款的前提下，我們授予您有限、非獨家、不可轉讓、可撤銷的授權，允許您在個人裝置上使用本 App，僅限個人非商業用途。您不得：\n\n• 修改、改編或創建本 App 的衍生作品。\n• 對本 App 進行逆向工程、反編譯或反組譯。\n• 移除或更改任何版權、商標或所有權聲明。\n• 將本 App 用於任何非法或未經授權的目的。\n• 向第三方分發、再授權或轉讓本 App。',
    terms4Title: '4. 共用行事曆',
    terms4Text: '當您邀請他人加入行事曆時，由您決定對方的權限。編輯者可以在共用行事曆上新增、修改和刪除計畫和清單。請只邀請您信任的人。您可以隨時停止共用，並對您加入共用行事曆的內容負責。',
    terms5Title: '5. 使用規範',
    terms5Text: '您同意不使用本 App 寄送不請自來的邀請、騷擾他人，或以任何可能損害、停用、過度負荷本 App 或干擾他人使用的方式使用本 App。',
    terms6Title: '6. 智慧財產權',
    terms6Text: '本 App，包括其設計、程式碼、圖形和商標，屬於 Irilia Calendar 及其授權人所有。您保留在 App 中建立之內容的所有權。App 中使用的字型依 SIL Open Font License 1.1 授權。',
    terms7Title: '7. 免責聲明',
    terms7Text: '本 App 依「現狀」及「現有」提供，不提供任何明示或暗示的保證，包括但不限於適銷性、特定目的適用性和非侵權的暗示保證。我們不保證本 App 不會中斷、安全或沒有錯誤。',
    terms8Title: '8. 責任限制',
    terms8Text: '在法律允許的最大範圍內，IRILIA CALENDAR 及其高級職員、董事、員工或代理人在任何情況下均不對因您使用本 App 而產生或與之相關的任何間接、附帶、特殊、後果性或懲罰性損害負責，包括資料遺失。',
    terms9Title: '9. 條款變更',
    terms9Text: '我們可能隨時修改本條款。如有重大變更，我們會透過 App 或電子郵件通知您。變更後繼續使用 App 即表示您接受修訂後的條款。',
    terms10Title: '10. 終止',
    terms10Text: '如果您違反本條款，我們可能暫停或終止您對本 App 的存取。您也可以隨時停止使用本 App，並要求我們刪除您的帳號。',
    terms11Title: '11. 管轄法律',
    terms11Text: '本條款受美國及加州法律管轄，不考慮其法律衝突條款。',
    terms12Title: '12. Apple App Store',
    terms12Text: '如果您從 Apple App Store 下載本 App，您確認：\n\n• 本條款是您與 Irilia Calendar 之間的協議，而非與 Apple。\n• Apple 沒有義務為本 App 提供維護或支援。\n• Apple 不對與本 App 相關的任何產品保證或索賠負責。\n• Apple 是本條款的第三方受益人，可以執行本條款。',
    terms13Title: '13. 聯絡我們',
    terms13Text: '如果您對本條款有任何疑問，請透過以下方式聯絡我們：',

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
