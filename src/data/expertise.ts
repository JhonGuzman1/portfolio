import type { Localized } from '../i18n';

export interface ExpertiseArea {
  id: 'backend' | 'frontend' | 'enterprise' | 'data' | 'cloud' | 'ai';
  title: Localized;
  items: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    id: 'backend',
    title: { es: 'Backend', en: 'Backend' },
    items: ['C#', '.NET', 'ASP.NET', 'Entity Framework Core', 'PHP', 'Laravel'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend y móvil', en: 'Frontend & mobile' },
    items: ['Blazor', 'JavaScript', 'Angular', 'Android', 'Java', 'Kotlin'],
  },
  {
    id: 'enterprise',
    title: { es: 'Soluciones empresariales', en: 'Enterprise solutions' },
    items: ['Dynamics 365 Finance & Operations', 'X++', 'Data Entities', 'OData', 'SSRS'],
  },
  {
    id: 'data',
    title: { es: 'Bases de datos', en: 'Databases' },
    items: ['SQL Server', 'PostgreSQL', 'MySQL'],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    items: ['Docker', 'GitHub Actions', 'Azure DevOps', 'AWS Lightsail', 'IIS'],
  },
  {
    id: 'ai',
    title: { es: 'Herramientas de IA', en: 'AI tools' },
    items: ['GitHub Copilot', 'Claude Code'],
  },
];
