import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n';
import apiboliviaShot from '../assets/projects/apibolivia.png';
import inventoryHome from '../assets/projects/inventory-home.png';
import inventoryMovements from '../assets/projects/inventory-movements.png';
import inventoryLocations from '../assets/projects/inventory-locations.png';

/**
 * Project content. Adding a project = adding an object here (plus images in
 * src/assets/projects/). Components render whatever is defined.
 *
 * Content rules:
 *  - `features` lists only what is implemented today.
 *  - `planned` is optional and always rendered with a "planned" label.
 *  - `stack` lists only verified technologies.
 */

export interface ProjectLink {
  label: Localized;
  href: string;
}

export interface Screenshot {
  src: ImageMetadata;
  alt: Localized;
}

export interface ArchitectureNode {
  name: string;
  description: Localized;
}

export interface Project {
  id: string;
  name: Localized;
  tagline: Localized;
  summary: Localized;
  features: Localized[];
  planned?: Localized[];
  stack: string[];
  links: ProjectLink[];
  /** Lead visual. If missing, the architecture diagram is used instead. */
  cover?: Screenshot;
  architecture?: {
    title: Localized;
    description: Localized;
    nodes: ArchitectureNode[];
  };
  screenshots?: Screenshot[];
}

export const projects: Project[] = [
  {
    id: 'apibolivia',
    name: { es: 'API Bolivia', en: 'API Bolivia' },
    tagline: {
      es: 'API REST pública con datos geográficos de Bolivia.',
      en: 'Public REST API with geographic data about Bolivia.',
    },
    summary: {
      es: 'Endpoints simples y consistentes que cualquier aplicación puede integrar sin autenticación, comenzando por la división administrativa del país: 9 departamentos y 112 provincias.',
      en: 'Simple, consistent endpoints that any application can integrate without authentication, starting with the country’s administrative divisions: 9 departments and 112 provinces.',
    },
    features: [
      { es: 'Departamentos: listado y consulta por id', en: 'Departments: list and get by id' },
      { es: 'Provincias: listado, consulta por id y filtro por departamento', en: 'Provinces: list, get by id and filter by department' },
      { es: 'Respuesta uniforme { success, data, meta }', en: 'Uniform { success, data, meta } response' },
      { es: 'JSON UTF-8 con CORS habilitado, sin API key', en: 'UTF-8 JSON with CORS enabled, no API key' },
      { es: 'Consola para probar endpoints desde el sitio', en: 'In-site console to try endpoints' },
    ],
    // Verified from the public site: Astro-built frontend (_astro assets),
    // served through Cloudflare. Backend stack still to be confirmed.
    stack: ['REST', 'JSON', 'Astro', 'Cloudflare'],
    links: [{ label: { es: 'Visitar apibolivia.com', en: 'Visit apibolivia.com' }, href: 'https://apibolivia.com' }],
    cover: {
      src: apiboliviaShot,
      alt: {
        es: 'Página principal de API Bolivia con la consola para probar la API',
        en: 'API Bolivia home page with the API console',
      },
    },
  },
  {
    id: 'inventory',
    name: { es: 'Sistema de Gestión de Inventario', en: 'Inventory Management System' },
    tagline: {
      es: 'Sistema web para la gestión de inventario y almacenes.',
      en: 'Web system for inventory and warehouse management.',
    },
    summary: {
      es: 'Sistema empresarial para administrar productos, almacenes, proveedores y operaciones de inventario. Cada cambio de stock nace de un documento y queda registrado como movimiento.',
      en: 'A business system to manage products, warehouses, suppliers and inventory operations. Every stock change originates from a document and is recorded as a movement.',
    },
    features: [
      {
        es: 'Productos con presentaciones, códigos de barras, precios, fotos, lotes y vencimientos',
        en: 'Products with presentations, barcodes, prices, photos, batches and expiry dates',
      },
      {
        es: 'Almacenes con ubicaciones internas, proveedores, categorías y marcas',
        en: 'Warehouses with internal locations, suppliers, categories and brands',
      },
      {
        es: 'Inventario inicial, ajustes, conteos físicos y transferencias',
        en: 'Opening stock, adjustments, physical counts and transfers',
      },
      {
        es: 'Flujo borrador → confirmado → anulado, sin saldos negativos',
        en: 'Draft → confirmed → voided workflow, with no negative balances',
      },
      {
        es: 'Kardex y stock actual por almacén, ubicación y lote',
        en: 'Stock ledger and current stock by warehouse, location and batch',
      },
      {
        es: 'Permisos por pantalla y acción, auditoría de cambios y registro de seguridad',
        en: 'Per-screen and per-action permissions, change audit and security log',
      },
      {
        es: 'Importación y exportación masiva en Excel con vista previa',
        en: 'Bulk Excel import and export with preview',
      },
    ],
    stack: [
      '.NET 10',
      'Blazor Web App',
      'Entity Framework Core',
      'PostgreSQL',
      'MudBlazor',
      'Docker',
      'GitHub Actions',
      'AWS Lightsail',
    ],
    links: [],
    cover: {
      src: inventoryHome,
      alt: {
        es: 'Pantalla de inicio del sistema de inventario con los módulos de administración, auditoría y maestros',
        en: 'Inventory system home screen with administration, audit and master data modules',
      },
    },
    screenshots: [
      {
        src: inventoryMovements,
        alt: {
          es: 'Listado de movimientos de inventario con filtros por número, tipo, estado y almacén',
          en: 'Inventory movements list with filters by number, type, status and warehouse',
        },
      },
      {
        src: inventoryLocations,
        alt: {
          es: 'Ubicaciones de un almacén, con las ubicaciones de sistema GENERAL y TRANSITO',
          en: 'Locations of a warehouse, including the GENERAL and TRANSITO system locations',
        },
      },
    ],
  },
];
