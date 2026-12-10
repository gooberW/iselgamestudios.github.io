import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import en from '../lang/en.json'
import pt from '../lang/pt.json'

export type Language = 'en' | 'pt'

const translations = { en, pt }
type Translations = typeof pt

interface LangContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: Translations
}

interface LangProviderProps {
  children: ReactNode
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: LangProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'pt'
    const savedLanguage = localStorage.getItem('language')
    return savedLanguage === 'en' || savedLanguage === 'pt' ? savedLanguage : 'pt'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  return (
    <LangContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLanguage(): LangContextValue {
  const context = useContext(LangContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LangProvider')
  }
  return context
}