# Plan de implementación: exploración del directorio y guía por ciudad

**Rama**: `feat/JG/explore-spec` (o `001-directory-explore-ui` según convención Speckit)  
**Fecha**: 2026-04-09  
**Última actualización**: 2026-04-09 (catálogo UBICA + **Principio VIII** móvil)  
**Spec**: [spec.md](./spec.md)

**Entrada**: Especificación `001-directory-explore-ui` + arquitectura UBICA (Next.js, NestJS, PostgreSQL/PostGIS/pgvector, worker de IA, object storage, GCP).

## Resumen

Este entregable implementa la **experiencia pública** del directorio UBICA descrita en el spec: **landing** distintiva, **exploración por país** con ciudades del **catálogo de la plataforma**, **guía por ciudad** con alternancia **mapa / informativo**, e **interfaz tipo chat** alimentada por **UBICA** (**FR-006**), con **diseño amigable para móvil y táctil** (**FR-008**, **Principio VIII** de la constitución).

El **front** (`apps/web`, Next.js) obtiene datos mediante **API REST o equivalente** expuesta por **`apps/api`** (NestJS), que lee **PostgreSQL** (con **PostGIS** para geometrías de ciudad y puntos de mapa). El **chat de guía** no sustituye al chatbot multi-tenant por negocio de la constitución: es un **descubrimiento en contexto de ciudad** con búsqueda/emparejamiento servida por la API (texto; evolución posible hacia búsqueda semántica interna con pgvector en el mismo bounded context del directorio).

## Contexto técnico

| Campo | Valor (este feature) |
|--------|----------------------|
| **Lenguaje / runtime** | TypeScript 5.x; Node.js LTS en API y build de Next.js. |
| **Dependencias principales** | **Next.js** (App Router), **React**; **NestJS**; **Drizzle ORM** + **drizzle-kit**; **MapLibre GL** / `react-map-gl` para el mapa (teselas no sustituyen el catálogo de negocios). |
| **Almacenamiento** | **PostgreSQL** + **PostGIS** para país/ciudad/ítems de guía y coordenadas; metadatos de medios en BD y binarios en **object storage** cuando aplique a fichas enlazadas. |
| **Pruebas** | Vitest/Jest + Testing Library (web); Supertest o equivalente (API); contratos en `contracts/`; validación manual **móvil** (SC-005). |
| **Plataforma** | Web **mobile-first / responsive**, `viewport` correcto, objetivos táctiles; API desplegable en Cloud Run (u homólogo). |
| **Tipo de proyecto** | Monorepo: `apps/web`, `apps/api`; paquetes compartidos en `packages/*` (tipos, esquemas). |
| **Rendimiento** | TTI razonable en rutas públicas; mapa cargado de forma diferida; API con paginación en listados de ciudad. |
| **Restricciones** | **FR-006**: catálogo UBICA; **FR-008 / Principio VIII**: UX móvil y táctil; HTML rastreable y SEO (Principio VII). |
| **Escala / alcance** | Al menos un país operativo; varias ciudades; ítems de guía suficientes para pruebas de SC-003. |

**Arquitectura de plataforma (contexto)**:

- **Next.js**: directorio público, guías, SSR/ISR y SEO.
- **NestJS**: módulos alineados con **Directory / city guide** (p. ej. bajo `directory`, `locations`, o convención del repo); más adelante integración con `businesses`, `analytics`, etc.
- **PostgreSQL + PostGIS + pgvector**: datos de guía y negocios; pgvector reservado para evolución de búsqueda conversacional interna.
- **Worker**: no obligatorio para el MVP de este spec si la búsqueda de guía es síncrona; los jobs de conocimiento por negocio siguen siendo ajenos a esta UI salvo decisión explícita.
- **Despliegue**: GCP (Cloud Run web + api, Postgres administrado, bucket, Secret Manager) como línea base.

## Comprobación de constitución (UBICA)

*Puerta: cumplir antes de implementar; revisar tras contratos y modelo de datos.*

| Comprobación | Cómo se satisface en este plan |
|--------------|--------------------------------|
| **Aislamiento multi-tenant** | Listados y búsqueda de **negocios** filtran por **`business_id`** y **ámbito de ciudad** en API; no se mezclan resultados entre negocios ni entre ciudades en las consultas de guía. |
| **Ajuste al stack** | **Next.js + NestJS + Postgres/PostGIS** conforme a constitución; sin excepción por “solo mock”. |
| **Resolución de sitio** | Rutas por **path** para landing, país y guía (`contracts/rutas-publicas.md`). Resolución por **host** para sitios por negocio queda fuera de este spec. |
| **Chat / conocimiento** | El “chat” de **guía** usa **endpoints de búsqueda/catálogo** con `cityId` (y límites de tipo de entidad); el **chatbot por negocio** con RAG por `business_id` sigue siendo el modelo de producto global; este feature no lo sustituye. |
| **Alcance MVP constitucional** | Refuerza directorio y guía con mapa y SEO; encaja como parte del MVP mayor de UBICA. |
| **Mapa y búsqueda** | **PostGIS** para geometrías y “cerca de” cuando se implemente en API; criterios de ranking documentados en `research.md` / contratos. |
| **SEO** | `generateMetadata`, canonical, sitemap y robots según `contracts/rutas-publicas.md` y Principio VII. |
| **Móvil** | Layouts fluidos, sin scroll horizontal en contenido principal, mapa/chat usables con tacto, CTA y toggle accesibles en ≤390px (Principio VIII). |

**Post-diseño**: sin violaciones; **tabla de complejidad** vacía salvo que el equipo acorte temporalmente el alcance (documentar entonces en una nota de release, no como norma del spec).

## Estructura del repositorio (objetivo monorepo)

### Documentación (este feature)

```text
specs/001-directory-explore-ui/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── rutas-publicas.md
│   └── api-directorio-guia.md
├── spec.md
└── checklists/
```

### Código fuente (convención UBICA)

```text
apps/
  web/                 # Next.js: páginas públicas, componentes de guía, cliente de API
  api/                 # NestJS: módulo(s) de directorio / ubicaciones / búsqueda guía
packages/
  types/               # DTOs compartidos (opcional)
  schemas/             # Validación Zod / OpenAPI compartida (opcional)
```

**Decisión**: Implementación repartida entre **`apps/web`** y **`apps/api`**; persistencia en **Postgres** según `data-model.md`.

## Complejidad y excepciones temporales

> Sin excepciones a la constitución para este spec. Si por capacidad se entrega primero la UI contra una **API stub** interna, debe exponer la **misma forma de contrato** que la API definitiva y rechazar datos de terceros como fuente de negocio (**FR-006**).

## Fases del plan

### Fase 0 — Investigación (`research.md`)

Decisiones de mapa, estado mapa/informativo en URL, estrategia de búsqueda para el chat de guía (texto en servidor; criterios de relevancia).

### Fase 1 — Diseño (`data-model.md`, `contracts/`, `quickstart.md`)

- Esquema lógico y persistencia para país, ciudad e ítems de guía.
- Contratos **HTTP** en `contracts/api-directorio-guia.md` y **rutas/SEO** en `contracts/rutas-publicas.md`.
- Arranque local de web + api + base en `quickstart.md`.

### Fase 2 — Tareas

Generadas con `/speckit.tasks`.

---

## Arquitectura de referencia (resumen)

Flujo: **Internet** → **CDN / balanceador** → **Next.js** ↔ **NestJS** → **PostgreSQL** (+ PostGIS; pgvector según evolución) y **object storage**; **worker** y **LLM** para el chatbot por negocio en otros flujos.

**Multi-tenant**: contenido de negocio acotado por **`business_id`**; guía por ciudad acotada por **`cityId`** / país.

**Resolución de sitios por negocio**: directorio, subdominio, dominio propio (fuera del alcance directo de este spec).

**Modelo amplio UBICA**: `businesses`, medios, productos, servicios, FAQs, `website_configs`, dominios, conocimiento y chat por negocio—la guía ciudad consume un **subconjunto** o **vistas** alineadas con el directorio.

**Caché**: ISR/caché HTTP en Next; caché por ciudad en API donde aplique; invalidación al publicar cambios de catálogo.

**Bounded contexts**: **Directory & city guide** (este feature), Business Profile, Website Builder, Chatbot (por negocio), Billing.

**Roadmap producto** (recordatorio): V1 plataforma incluye directorio, fichas, chat contextual por negocio, sitio simple, etc.; esta especificación cubre la **cáscara pública de exploración y guía** alimentada por datos propios.
