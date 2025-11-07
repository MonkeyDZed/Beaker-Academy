/**
 * i18n Configuration
 * Internationalization setup with support for French, English, and Arabic (RTL)
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import commonFr from '../locales/fr/common.json';
import volumeFr from '../locales/fr/volume.json';
import levelsFr from '../locales/fr/levels.json';

import commonEn from '../locales/en/common.json';
import volumeEn from '../locales/en/volume.json';
import levelsEn from '../locales/en/levels.json';

import commonAr from '../locales/ar/common.json';
import volumeAr from '../locales/ar/volume.json';
import levelsAr from '../locales/ar/levels.json';

// Supported languages
export const languages = {
  fr: { nativeName: 'Français', dir: 'ltr' },
  en: { nativeName: 'English', dir: 'ltr' },
  ar: { nativeName: 'العربية', dir: 'rtl' },
} as const;

export type LanguageCode = keyof typeof languages;

// Translation resources
const resources = {
  fr: {
    common: commonFr,
    volume: volumeFr,
    levels: levelsFr,
  },
  en: {
    common: commonEn,
    volume: volumeEn,
    levels: levelsEn,
  },
  ar: {
    common: commonAr,
    volume: volumeAr,
    levels: levelsAr,
  },
};

// Initialize i18next
i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Pass i18n to react-i18next
  .init({
    resources,
    defaultNS: 'common',
    fallbackLng: 'fr',

    // Language detection options
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'beaker-academy-language',
    },

    // Interpolation options
    interpolation: {
      escapeValue: false, // React already escapes values
    },

    // React options
    react: {
      useSuspense: false,
    },
  });

// Update HTML dir attribute when language changes
i18n.on('languageChanged', (lng: string) => {
  const lang = lng as LanguageCode;
  const dir = languages[lang]?.dir || 'ltr';
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', lng);
});

// Set initial direction
const initialLang = (i18n.language || 'fr') as LanguageCode;
const initialDir = languages[initialLang]?.dir || 'ltr';
document.documentElement.setAttribute('dir', initialDir);
document.documentElement.setAttribute('lang', initialLang);

export default i18n;
