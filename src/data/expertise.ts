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
    items: ['C#', '.NET', '.NET Framework', 'ASP.NET', 'Entity Framework Core', 'LINQ', 'X++', 'PHP', 'Laravel'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend y móvil', en: 'Frontend & mobile' },
    items: [
      'Blazor',
      'Razor',
      'JavaScript',
      'Angular',
      'Android',
      'Google Maps API',
      'Firebase Cloud Messaging',
    ],
  },
  {
    id: 'enterprise',
    title: { es: 'Soluciones empresariales', en: 'Enterprise solutions' },
    items: [
      'Dynamics 365 Finance & Operations',
      'Chain of Command',
      'Event Handlers',
      'Data Entities',
      'OData',
      'Custom Services',
      'REST APIs',
      'SSRS',
      'Batch jobs',
      'Workflows',
    ],
  },
  {
    id: 'data',
    title: { es: 'Bases de datos', en: 'Databases' },
    items: ['PostgreSQL', 'SQL Server', 'MySQL'],
  },
  {
    id: 'cloud',
    title: { es: 'Cloud y DevOps', en: 'Cloud & DevOps' },
    items: ['Docker', 'GitHub Actions', 'AWS Lightsail', 'Azure DevOps', 'IIS'],
  },
  {
    id: 'ai',
    title: { es: 'Desarrollo asistido por IA', en: 'AI-assisted development' },
    items: ['Claude Code', 'GitHub Copilot', 'AI Agents', 'Spec-Driven Development', 'Prompt Engineering'],
  },
];
