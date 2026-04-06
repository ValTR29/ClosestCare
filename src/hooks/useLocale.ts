"use client"

import { useParams } from 'next/navigation'

// Mapping for locale to speech recognition and TTS languages
const LOCALE_LANGUAGE_MAP: Record<string, string> = {
  'en': 'en-US',
  'pt-BR': 'pt-BR',
  'pt-PT': 'pt-PT',
  'pt': 'pt-BR' // Default Portuguese to Brazilian
}

export function useLocale() {
  const params = useParams()
  const locale = params?.locale as string || 'en'

  // Get the appropriate language code for speech APIs
  const speechLanguage = LOCALE_LANGUAGE_MAP[locale] || 'en-US'

  // Get human-readable language name
  const getLanguageName = (lang: string): string => {
    const names: Record<string, string> = {
      'en-US': 'English (US)',
      'pt-BR': 'Português (Brasil)',
      'pt-PT': 'Português (Portugal)'
    }
    return names[lang] || lang
  }

  return {
    locale,
    speechLanguage,
    languageName: getLanguageName(speechLanguage),
    isPortuguese: speechLanguage.startsWith('pt'),
    isEnglish: speechLanguage.startsWith('en')
  }
}