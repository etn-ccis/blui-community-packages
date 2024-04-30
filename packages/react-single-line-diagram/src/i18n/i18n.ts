import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import EN from "./locales/en";

const translations = {
  en: { translations: EN },
  "en-US": { translations: EN },
};

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: window.navigator.language,
    fallbackLng: "en",
    debug: true,
    resources: translations,
    ns: ["translations"],
    defaultNS: "translations",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
