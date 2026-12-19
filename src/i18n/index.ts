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
    projects: { es: 'Proyectos', en: 'Projects' },
    stack: { es: 'Tecnologías', en: 'Technologies' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  links: {
    email: { es: 'Correo', en: 'Email' },
  },
  sections: {
    projects: {
      title: { es: 'Proyectos personales', en: 'Personal projects' },
    },
    stack: {
      title: { es: 'Tecnologías', en: 'Technologies' },
    },
    contact: {
      kicker: { es: 'Contacto', en: 'Contact' },
      title: { es: 'Hablemos', en: "Let's talk" },
      body: {
        es: 'Si tienes preguntas sobre mi trabajo o algún proyecto, escríbeme.',
        en: 'If you have questions about my work or any project, send me an email.',
      },
    },
  },
  project: {
    implemented: { es: 'Implementado', en: 'Implemented' },
    planned: { es: 'Planificado', en: 'Planned' },
    stack: { es: 'Tecnologías', en: 'Technologies' },
    visit: { es: 'Visitar sitio', en: 'Visit site' },
    view: { es: 'Ver', en: 'View' },
    previous: { es: 'Imagen anterior', en: 'Previous image' },
    next: { es: 'Imagen siguiente', en: 'Next image' },
    close: { es: 'Cerrar', en: 'Close' },
    image: { es: 'Imagen', en: 'Image' },
  },
  theme: { es: 'Cambiar tema', en: 'Toggle theme' },
  skip: { es: 'Ir al contenido', en: 'Skip to content' },
} as const;
