---

## description: "Lista de tareas — exploración del directorio y guía por ciudad"

# Tasks: Exploración del directorio y guía por ciudad

**Input**: Documentos en `/specs/001-directory-explore-ui/` (`plan.md`, `spec.md`, `data-model.md`, `contracts/`, `research.md`, `quickstart.md`)

**Prerequisites**: `plan.md`, `spec.md`

**Tests**: No solicitados en el spec; esta lista no incluye tareas de test automatizado.

**Organización**: Fases por historia de usuario (US1 P1, US2 P2, US3 P3) para permitir entrega y prueba independiente.

## Formatos

- `**[P]`**: paralelizable (archivos distintos, sin depender de tareas incompletas del mismo grupo).
- `**[USn]**`: historia de usuario del `spec.md`.

## Phase 1: Setup (infraestructura compartida)

**Purpose**: Monorepo mínimo UBICA (`apps/web`, `apps/api`) alineado al plan.

- T001 Crear workspaces en la raíz del repo: `package.json` con workspaces y/o `pnpm-workspace.yaml` incluyendo `apps/web`, `apps/api` y opcionalmente `packages/types` 
- `T002 Configurar Turborepo monorepo`
- T003 Inicializar **Next.js** (App Router, TypeScript) en `apps/web/`
- T004 Inicializar **NestJS** en `apps/api/` con estructura modular estándar (`src/main.ts`, `src/app.module.ts`)
- T005 [P] Añadir configuración TypeScript compartida en `tsconfig.base.json` en la raíz y referencias desde `apps/web/tsconfig.json` y `apps/api/tsconfig.json`
- T006 [P] Añadir `.env.example` en la raíz con `DATABASE_URL` y `NEXT_PUBLIC_API_URL` documentados

---

## Phase 2: Foundational (bloqueante para todas las historias)

**Purpose**: Base de datos PostGIS, persistencia del directorio, API de lectura mínima y cliente web.

**⚠️ CRITICAL**: Ninguna historia de usuario puede completarse hasta terminar esta fase (salvo tareas marcadas [P] donde aplique).

- T006 Añadir `docker-compose.yml` en la raíz con servicio **PostgreSQL 15+** e imagen o script que habilite extensión **PostGIS** (o documentar comando `CREATE EXTENSION postgis` en `specs/001-directory-explore-ui/quickstart.md`)
- T007 Definir esquema y migraciones iniciales para `countries`, `cities`, `guide_items` según `specs/001-directory-explore-ui/data-model.md` (p. ej. `apps/api/prisma/schema.prisma` + `apps/api/prisma/migrations/` **o** migraciones SQL equivalentes en `apps/api/src/database/migrations/`)
- T008 Implementar capa de acceso a datos (PrismaService / TypeORM / Drizzle) en `apps/api/src/` y registrar módulo global de base de datos
- T009 Crear `DirectoryModule` en `apps/api/src/directory/directory.module.ts` importado desde `apps/api/src/app.module.ts`
- T010 Implementar `GET /v1/directory/countries` y `GET /v1/directory/countries/:countryCode/cities` en `apps/api/src/directory/directory.controller.ts` y `directory.service.ts` según `specs/001-directory-explore-ui/contracts/api-directorio-guia.md` (solo ciudades/ países publicados)
- T011 Implementar `GET /v1/directory/cities/by-slug/:countryCode/:citySlug` en `apps/api/src/directory/directory.service.ts` devolviendo 404 si no existe o no está publicada
- T012 Implementar `GET /v1/directory/cities/:cityId/guide-items` con paginación (`limit`/`cursor`) y **filtro estricto por `city_id`** en `apps/api/src/directory/directory.service.ts`
- T013 Configurar validación global (`ValidationPipe`) y filtro de excepciones JSON (`code`/`message`) en `apps/api/src/main.ts` y `apps/api/src/common/filters/http-exception.filter.ts`
- T014 Habilitar **CORS** desde origen del front local hacia la API en `apps/api/src/main.ts`
- T015 Crear cliente HTTP tipado para el directorio en `apps/web/lib/directory-api.ts` usando `fetch` y `process.env.NEXT_PUBLIC_API_URL`
- T016 [P] Implementar helpers SEO en `apps/web/lib/seo.ts` y metadatos base en `apps/web/app/layout.tsx` alineados con `specs/001-directory-explore-ui/contracts/rutas-publicas.md` y Principio VII de la constitución
- T017 [P] Añadir script de **seed** de desarrollo en `apps/api/prisma/seed.ts` (o `apps/api/src/database/seed.ts`) con al menos un país, varias ciudades publicadas e ítems de guía de prueba

**Checkpoint**: API responde países/ciudades/ítems; web puede llamar a la API; SEO base listo.

---

## Phase 3: User Story 1 — Llegar a UBICA y explorar ciudades (Priority: P1)

**Goal**: Flujo landing → exploración por país → guía de ciudad con datos del catálogo UBICA (FR-001–FR-003, FR-008 parcial).

**Independent Test**: Desde el navegador, llegar a una guía de ciudad concreta **sin** usar el toggle mapa/info ni el chat.

### Implementation

- T018 [US1] Implementar landing distintiva en `apps/web/app/page.tsx` con propuesta de valor y CTA hacia exploración por ubicación (FR-001, FR-007)
- T019 [US1] Implementar `apps/web/app/explore/[countryCode]/page.tsx` que liste ciudades vía API con **estado vacío** si no hay ciudades (FR-002)
- T020 [US1] Implementar `apps/web/app/guides/[citySlug]/page.tsx` leyendo `countryCode` desde `searchParams` y resolviendo ciudad con `GET .../cities/by-slug/:countryCode/:citySlug`; mostrar nombre, resumen y zona preparada para modos posteriores (FR-003)
- T021 [US1] Añadir `generateMetadata` en `apps/web/app/page.tsx`, `apps/web/app/explore/[countryCode]/page.tsx` y `apps/web/app/guides/[citySlug]/page.tsx` para título y descripción únicos
- T022 [US1] Crear componentes de navegación reutilizables en `apps/web/components/directory/CountryCityNav.tsx` enlazando landing → explore → guides con URLs coherentes

**Checkpoint**: US1 verificable de extremo a extremo con API + seeds.

---

## Phase 4: User Story 2 — Guía: vista mapa vs informativa (Priority: P2)

**Goal**: Alternar `?view=map` y `?view=info` con layouts distintos y mismos datos de `guide-items` (FR-004).

**Independent Test**: En la URL de guía, cambiar modo y comprobar énfasis visual sin datos contradictorios.

### Implementation

- T023 [P] [US2] Añadir dependencias MapLibre/`react-map-gl` en `apps/web/package.json` y componente `apps/web/components/guide/CityMap.tsx` con carga diferida (`dynamic` de Next)
- T024 [US2] Implementar `apps/web/components/guide/ViewModeToggle.tsx` sincronizado con `searchParams.view` (`map` | `info`) y `useRouter` desde `apps/web/app/guides/[citySlug]/page.tsx`
- T025 [US2] Implementar `apps/web/components/guide/CityGuideShell.tsx`: rama **map-led** (mapa protagonista, lista secundaria) usando mismos ítems que `GET guide-items`
- T026 [US2] En el mismo `CityGuideShell.tsx`, rama **informative-led** (listas/secciones protagonistas, mapa compacto o colapsable)
- T027 [US2] Pasar GeoJSON o props de marcadores desde ítems con `location` en `apps/web/app/guides/[citySlug]/page.tsx` hacia `CityMap.tsx` (sin fuentes de negocio externas)

**Checkpoint**: US2 verificable en desktop y móvil (FR-008).

---

## Phase 5: User Story 3 — Descubrimiento tipo chat (Priority: P3)

**Goal**: Chat de guía contra catálogo UBICA por `cityId`, sesión anónima y mensajes claros sin resultados (FR-005, FR-006).

**Independent Test**: Enviar consultas de prueba contra la API y validar ítems o respuesta explícita vacía (SC-003).

### Implementation

- T028 [US3] Añadir tablas `guide_chat_sessions` y `guide_chat_messages` al esquema y migración en `apps/api/prisma/schema.prisma` (o equivalente) según `specs/001-directory-explore-ui/data-model.md`
- T029 [US3] Implementar `GuideSearchService` en `apps/api/src/directory/guide-search.service.ts` con búsqueda **acotada a `city_id`** (full-text/`ILIKE` sobre `search_document` o campos indexados)
- T030 [US3] Exponer `POST /v1/directory/cities/:cityId/guide-search` en `apps/api/src/directory/directory.controller.ts` con cuerpo `{ sessionId?, message, locale? }` y respuesta `{ reply, items, sessionId }` según contrato
- T031 [US3] Persistir turnos usuario/asistente y `matched_item_ids` en `apps/api/src/directory/guide-search.service.ts`
- T032 [US3] Implementar `apps/web/components/guide/GuideChatPanel.tsx` (lista de mensajes, input, estados de carga y error)
- T033 [US3] Integrar `GuideChatPanel` en `apps/web/components/guide/CityGuideShell.tsx` para ambos modos de vista
- T034 [US3] Mostrar **tipo de entidad** por ítem (`business`, `event`, etc.) en tarjetas de resultados dentro del chat en `apps/web/components/guide/GuideChatPanel.tsx`
- T035 [US3] Añadir sugerencias de ejemplo cuando no haya coincidencias en `apps/web/components/guide/GuideChatPanel.tsx`
- T036 [US3] Aplicar **rate limiting** básico al endpoint `guide-search` en `apps/api/src/directory/` (p. ej. `@nestjs/throttler` en el controlador)

**Checkpoint**: US3 cumple FR-005/FR-006 y casos límite del spec (vacío, fallo API).

---

## Phase 6: Polish & cross-cutting

**Purpose**: SEO operativo, UX de fallos y alineación con documentación.

- T037 Implementar `apps/web/app/sitemap.ts` y `apps/web/app/robots.ts` incluyendo `/`, rutas `/explore/[countryCode]` y `/guides/[citySlug]` publicables según `specs/001-directory-explore-ui/contracts/rutas-publicas.md`
- T038 [P] Añadir `apps/web/app/guides/[citySlug]/loading.tsx` y `apps/web/app/guides/[citySlug]/error.tsx` para fallos de datos y tiempos de carga
- T039 [P] Revisión responsive (breakpoints) en `apps/web/components/guide/CityGuideShell.tsx` y `apps/web/app/explore/[countryCode]/page.tsx` (FR-008)
- T040 Actualizar scripts `dev`/`build` en raíz y comprobar que `specs/001-directory-explore-ui/quickstart.md` coincide con los comandos reales del monorepo

---

## Dependencies & Execution Order

### Phase dependencies

- **Phase 1** → **Phase 2** → **Phase 3 (US1)** → **Phase 4 (US2)** → **Phase 5 (US3)** → **Phase 6**
- **US2** depende de datos de guía y página de ciudad de **US1**
- **US3** depende de **US1** (contexto `cityId`) y del listado de ítems; puede solaparse tras T012 y T020, pero la UI del chat requiere `CityGuideShell` de US2 para integración completa (T033)

### User story order

1. **US1 (P1)**: MVP navegable con SEO básico por ruta.
2. **US2 (P2)**: Mapa + toggle sin cambiar contratos de API salvo query `view` en front.
3. **US3 (P3)**: Búsqueda conversacional en servidor.

### Parallel opportunities

- T004, T005, T016, T017 en paralelo tras existir esqueleto de apps.
- T023 (mapa) puede iniciarse en paralelo a últimos ajustes de US1 si ya hay `guide-items` de prueba.
- T037–T039 en paralelo entre sí una vez estabilizada la guía.

---

## Parallel example: US2

```bash
# Paralelo: dependencias de mapa + toggle (archivos distintos)
Task: "CityMap.tsx en apps/web/components/guide/CityMap.tsx"
Task: "ViewModeToggle.tsx en apps/web/components/guide/ViewModeToggle.tsx"
```

---

## Implementation strategy

### MVP (solo US1)

1. Completar Phase 1 y Phase 2.
2. Completar Phase 3 (US1).
3. Validar flujo y SC-001 manualmente; desplegar o demo.

### Entrega incremental

1. US1 → demo “directorio vivo”.
2. +US2 → experiencia mapa/guía alineada a constitución (mapa + geo interna).
3. +US3 → descubrimiento conversacional sin terceros como fuente de listados.

### Resumen de conteo


| Fase                 | Tareas |
| -------------------- | ------ |
| Phase 1 Setup        | 5      |
| Phase 2 Foundational | 12     |
| Phase 3 US1          | 5      |
| Phase 4 US2          | 5      |
| Phase 5 US3          | 9      |
| Phase 6 Polish       | 4      |
| **Total**            | **40** |


