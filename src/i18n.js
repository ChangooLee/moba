import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import ko from './locales/ko';
import en from './locales/en';
import ja from './locales/ja';
import zh from './locales/zh';

export const languages = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  zh: '中文',
};
const translations = { ko, en, ja, zh };

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: Object.fromEntries(
      Object.entries(translations).map(([key, translation]) => [
        key,
        { translation },
      ])
    ),
    fallbackLng: 'ko',
    supportedLngs: Object.keys(languages),
    load: 'languageOnly',
    interpolation: { escapeValue: false },
    detection: {
      order: ['querystring', 'localStorage', 'htmlTag'],
      lookupQuerystring: 'lang',
      caches: ['localStorage'],
    },
  });

export function useCopy() {
  const { i18n: instance } = useTranslation();
  const language = instance.resolvedLanguage || 'ko';
  const { common, pages } = translations[language];
  return {
    ...common,
    ...pages,
    language,
    event: pages.schedule.pastEvents.pohang20250920,
  };
}

export default i18n;
