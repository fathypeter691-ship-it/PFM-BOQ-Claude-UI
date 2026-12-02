import { createContext, useContext, useEffect, useState } from 'react'
import { strings } from './strings.js'
const Ctx = createContext()
export function LangProvider({ children }) {
  const [lang, setLang] = useState('ar')
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = dir }, [lang, dir])
  const t = (k) => strings[lang][k] ?? k
  const toggle = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))
  return <Ctx.Provider value={{ lang, dir, t, toggle }}>{children}</Ctx.Provider>
}
export const useLang = () => useContext(Ctx)
