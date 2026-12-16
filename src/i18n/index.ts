/**
 * Minimal i18n: Spanish is the default locale (served at /), English at /en/.
 * Content uses `Localized` values so each text lives next to its translation.
 */
export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export type Localized = Record<Lang, string>;

/** Resolve a localized value. */
export const t = (value: Localized, lang: Lang): string => value[lang];

/** Root URL of a locale, respecting the configured base path. */
export function homePath(lang: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return lang === defaultLang ? base : `${base}${lang}/`;
}

/** Interface strings that are not part of the content data. */
export const ui = {
  nav: {
    about: { es: 'Sobre mí', en: 'About' },
    projects: { es: 'Proyectos', en: 'Projects' },
    stack: { es: 'Stack', en: 'Stack' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    cta: { es: 'Ver proyectos', en: 'View projects' },
  },
  sections: {
    projects: {
      kicker: { es: 'Proyectos', en: 'Projects' },
      title: { es: 'Proyectos personales', en: 'Personal projects' },
    },
    stack: {
      kicker: { es: 'Stack técnico', en: 'Technical stack' },
      title: { es: 'Tecnologías', en: 'Technologies' },
    },
    contact: {
      kicker: { es: 'Contacto', en: 'Contact' },
      title: { es: '¿Quieres ver más de mi trabajo?', en: 'Want to see more of my work?' },
      body: {
        es: 'Encuentra mi código y mi perfil profesional en estos enlaces.',
        en: 'You can find my code and professional profile at these links.',
      },
    },
  },
  project: {
    implemented: { es: 'Implementado', en: 'Implemented' },
    planned: { es: 'Planificado', en: 'Planned' },
    stack: { es: 'Tecnologías', en: 'Technologies' },
  },
  theme: { es: 'Cambiar tema', en: 'Toggle theme' },
  skip: { es: 'Ir al contenido', en: 'Skip to content' },
} as const;
