import type { Localized } from '../i18n';

/** Professional links. `null` hides the link everywhere. */
export interface SiteLinks {
  github: string | null;
  linkedin: string | null;
  email: string | null;
}

export const site = {
  name: 'Jhon Guzman',
  role: { es: 'Full Stack Developer', en: 'Full Stack Developer' } satisfies Localized,
  /** Initials used in the header, footer and favicon. */
  mark: 'JG',

  title: {
    es: 'Jhon Guzman — Full Stack Developer',
    en: 'Jhon Guzman — Full Stack Developer',
  } satisfies Localized,
  description: {
    es: 'Full Stack Developer enfocado en sistemas empresariales, integraciones, bases de datos y aplicaciones web y móviles.',
    en: 'Full Stack Developer focused on enterprise systems, integrations, databases, and web and mobile applications.',
  } satisfies Localized,

  hero: {
    summary: {
      es: 'Ingeniero de Software con más de 5 años de experiencia en sistemas empresariales, integraciones, aplicaciones web y móviles.',
      en: 'Software Engineer with more than 5 years of experience in enterprise systems, integrations, and web and mobile applications.',
    } satisfies Localized,
  },

  links: {
    github: 'https://github.com/JhonGuzman1',
    linkedin: 'https://www.linkedin.com/in/jhon-guzman-o/',
    email: 'jdguzman.ortega@gmail.com',
  } as SiteLinks,
};
