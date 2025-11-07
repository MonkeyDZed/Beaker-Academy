/**
 * i18n Barrel Export
 * Centralized export for internationalization utilities
 */

export { default as i18n, languages, type LanguageCode } from './config';
export { useTranslation } from 'react-i18next';
export * from './levelTranslations';
