import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Locale, UiDictionary } from './types'
import { pt } from './locales/pt'
import { en } from './locales/en'
import { es } from './locales/es'

const dictionaries: Record<Locale, UiDictionary> = { pt, en, es }

const STORAGE_KEY = 'locale'

function readStoredLocale(): Locale {
  if (typeof window === 'undefined') return 'pt'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'pt' || stored === 'en' || stored === 'es' ? stored : 'pt'
}

interface LocaleContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: UiDictionary
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)

  useEffect(() => {
    document.documentElement.lang = dictionaries[locale].meta.htmlLang
    window.localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale: setLocaleState,
      t: dictionaries[locale],
    }),
    [locale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useTranslation(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useTranslation must be used within a LocaleProvider')
  return ctx
}
