import nl from './nl.js';
import en from './en.js';

/** Nieuwe taal toevoegen: maak een tekstbestand, zet hem hier bij en geef per pagina een adres. */
export const LOCALES = {
  nl: { label: 'NL', name: 'Nederlands', og: 'nl_NL', copy: nl },
  en: { label: 'EN', name: 'English', og: 'en_GB', copy: en },
};
export const DEFAULT = 'nl';
export const X_DEFAULT = 'en';

export const ROUTES = {
  home: { nl: '/', en: '/en/' },
  solo: { nl: '/zzp/', en: '/en/individuals/' },
  team: { nl: '/teams/', en: '/en/teams/' },
  org: { nl: '/organisaties/', en: '/en/organizations/' },
  how: { nl: '/hoe-het-werkt/', en: '/en/how-it-works/' },
  about: { nl: '/over-ons/', en: '/en/about/' },
  waitlist: { nl: '/wachtlijst/', en: '/en/waitlist/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
  thanks: { nl: '/bedankt/', en: '/en/thanks/' },
};
export const NOINDEX = ['thanks'];

export const t = (lang) => LOCALES[lang].copy;
export const path = (page, lang) => ROUTES[page][lang];
