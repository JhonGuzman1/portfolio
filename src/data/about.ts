import type { Localized } from '../i18n';

/** A tag is either a technology name (same in every language) or a translated label. */
export type Tag = string | Localized;

export interface AboutArea {
  title: Localized;
  description: Localized;
  tags: Tag[];
}

export const about = {
  title: {
    es: 'Experiencia',
    en: 'Experience',
  } satisfies Localized,
  intro: {
    es: 'Cuento con experiencia en proyectos de software para distintos sectores, incluyendo sistemas empresariales, plataformas de gestión y aplicaciones web y móviles. He trabajado en el desarrollo de funcionalidades, integraciones entre sistemas, gestión de bases de datos y soporte de aplicaciones en producción.',
    en: 'I have worked on software projects across different industries, including enterprise systems, management platforms, and web and mobile applications. My work covers feature development, system integrations, database management and production support.',
  } satisfies Localized,

  areas: [
    {
      title: { es: 'Sistemas empresariales', en: 'Enterprise systems' },
      description: {
        es: 'Experiencia en desarrollo y personalización de sistemas empresariales con .NET (C#), Laravel (PHP) y Microsoft Dynamics 365 Finance & Operations. En .NET trabajé con lógica de negocio, acceso a datos y mantenimiento de aplicaciones empresariales. En Dynamics 365 trabajé con módulos de ventas, compras, inventario, almacenes y recursos humanos. También participé en el mantenimiento y evolución de un ERP desarrollado con Laravel.',
        en: 'Experience developing and customizing enterprise systems with .NET (C#), Laravel (PHP) and Microsoft Dynamics 365 Finance & Operations. In .NET I worked on business logic, data access and maintenance of enterprise applications. In Dynamics 365 I worked with the sales, procurement, inventory, warehousing and human resources modules. I also took part in maintaining and evolving an ERP built with Laravel.',
      },
      tags: ['Dynamics 365 F&O', 'X++', '.NET / C#', 'Laravel / PHP', 'SQL Server / MySQL', 'SSRS', 'Chain of Command'],
    },
    {
      title: { es: 'Integraciones y APIs', en: 'Integrations & APIs' },
      description: {
        es: 'Desarrollo de APIs REST con .NET para exponer información y permitir su consumo desde aplicaciones externas. También implementé integraciones entre Dynamics 365 y otros sistemas mediante OData, Data Entities y servicios personalizados.',
        en: 'Development of REST APIs with .NET to expose data for external applications. I also implemented integrations between Dynamics 365 and other systems using OData, Data Entities and custom services.',
      },
      tags: ['.NET / C#', 'REST APIs', 'OData', 'Data Entities', 'Custom Services'],
    },
    {
      title: { es: 'Aplicaciones web y móviles', en: 'Web & mobile applications' },
      description: {
        es: 'Desarrollo del backoffice de una plataforma de transporte por aplicación con .NET, Entity Framework y SQL Server. También trabajé en sistemas web y móviles para empresas del sector salud. En Android desarrollé aplicaciones nativas, incluyendo diseño de interfaces, almacenamiento local con SQLite e integración de servicios como Google Maps y Firebase Cloud Messaging.',
        en: 'Development of the back office of a ride-hailing platform with .NET, Entity Framework and SQL Server. I also worked on web and mobile systems for healthcare companies. On Android I built native apps, including interface design, local storage with SQLite and integration of services such as Google Maps and Firebase Cloud Messaging.',
      },
      tags: [
        'ASP.NET / .NET',
        'Entity Framework',
        'LINQ',
        'SQL Server',
        'Laravel / PHP',
        'Android / Java',
        'SQLite',
        'Google Maps API',
        'Firebase Cloud Messaging',
      ],
    },
    {
      title: { es: 'Análisis y requerimientos', en: 'Analysis & requirements' },
      description: {
        es: 'Análisis de necesidades de clientes, levantamiento de requerimientos y definición de soluciones técnicas junto al equipo de desarrollo. También he realizado estimaciones de tiempo, seguimiento de tareas y coordinación de entregas. Mi experiencia incluye validación de funcionalidades, corrección de errores y mantenimiento de aplicaciones en producción.',
        en: 'Analysis of client needs, requirements gathering and definition of technical solutions with the development team. I have also estimated work, tracked tasks and coordinated deliveries. My experience includes feature validation, bug fixing and maintenance of applications in production.',
      },
      tags: [
        { es: 'Levantamiento de requerimientos', en: 'Requirements gathering' },
        { es: 'Análisis técnico', en: 'Technical analysis' },
        { es: 'Estimación de tareas', en: 'Task estimation' },
        { es: 'Planificación de entregas', en: 'Delivery planning' },
        { es: 'Metodologías ágiles', en: 'Agile methodologies' },
      ],
    },
  ] satisfies AboutArea[],
};
