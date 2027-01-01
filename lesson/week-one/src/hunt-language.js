import { huntText } from '../../../lib/i18n.ts'

export const english = () => (document.querySelector('dd365-bar')?.lang || document.documentElement.lang) === 'en'
export const local = (label, values) => huntText(english() ? 'en' : 'zh-HK', label, values)
