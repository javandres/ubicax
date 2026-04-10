---

## description: "Lista de tareas — exploración del directorio y guía por ciudad"

# Tasks: Exploración del directorio y guía por ciudad

**Input**: Documentos en `/specs/001-directory-explore-ui/` (`plan.md`, `spec.md`, `data-model.md`, `contracts/`, `research.md`, `quickstart.md`)

**Prerequisites**: `plan.md`, `spec.md`

**ORM**: **Drizzle ORM** (`drizzle-orm`) con **drizzle-kit** para migraciones SQL y driver **`postgres`** o **`pg`** según el estándar del repo.

**Constitución**: Las tareas de front deben respetar el **Principio VIII** (UX **móvil y táctil**) en paralelo a SEO (VII).

**Tests**: No hay tests automatizados obligatorios; el spec define **SC-005** (moderado en móvil).

**Organización**: Fases por historia de usuario (US1 P1, US2 P2, US3 P3) para permitir entrega y prueba independiente.

## Formatos

- `**[P]`**: paralelizable (archivos distintos, sin depender de tareas incompletas del mismo grupo).
- `**[USn]**`: historia de usuario del `spec.md`.

## Phase 1: Setup (infraestructura compartida)

**Purpose**: Monorepo mínimo UBICA (`apps/web`, `apps/api`) alineado al plan.

- [x] T001 Crear workspaces en la raíz del repo: `package.json` con workspaces y `pnpm-workspace.yaml` / npm workspaces incluyendo `apps/web`, `apps/api` y opcionalmente `packages/types`
- [x] T002 Configurar **Turborepo** (`turbo.json` en la raíz) con pipelines `dev`/`build`/`lint` para `web` y `api`
- [x] T003 Inicializar **Next.js** (App Router, TypeScript) en `apps/web/`
- [x] T004 Inicializar **NestJS** en `apps/api/` con estructura modular estándar (`src/main.ts`, `src/app.module.ts`)
- [x] T005 [P] Añadir configuración TypeScript compartida en `tsconfig.base.json` en la raíz y referencias desde `apps/web/tsconfig.json` y `apps/api/tsconfig.json`
- [x] T006 [P] Añadir `.env.example` en la raíz con `DATABASE_URL` y `NEXT_PUBLIC_API_URL` documentados

---

## Phase 2: Foundational (bloqueante para todas las historias)

**Purpose**: Base de datos PostGIS, persistencia con **Drizzle**, API de lectura mínima y cliente web.

**⚠️ CRITICAL**: Ninguna historia de usuario puede completarse hasta terminar esta fase (salvo tareas marcadas [P] donde aplique).

- [x] T007 Añadir `docker-compose.yml` en la raíz con servicio **PostgreSQL 15+** con imagen **PostGIS** (p. ej. `postgis/postgis:16-3.4`) o documentar `CREATE EXTENSION postgis` en `specs/001-directory-explore-ui/quickstart.md`
- [x] T008 Definir esquema Drizzle en `apps/api/src/db/schema.ts` (tablas `countries`, `cities`, `guide_items` y enums según `specs/001-directory-explore-ui/data-model.md`); añadir `apps/api/drizzle.config.ts` y generar migraciones iniciales con **drizzle-kit** en `apps/api/drizzle/` (o `apps/api/src/db/migrations/`)
- [x] T009 Implementar cliente de base de datos: instancia Drizzle + pool (`postgres`/`pg`) en `apps/api/src/db/index.ts`, proveedor/módulo NestJS `DbModule` en `apps/api/src/db/db.module.ts` que exporte `DRIZZLE` o el tipo `NodePgDatabase` / `PostgresJsDatabase` inyectable
- [x] T010 Crear `DirectoryModule` en `apps/api/src/directory/directory.module.ts` importado desde `apps/api/src/app.module.ts` e inyectar el cliente Drizzle en servicios
- [x] T011 Implementar `GET /v1/directory/countries` y `GET /v1/directory/countries/:countryCode/cities` en `apps/api/src/directory/directory.controller.ts` y `directory.service.ts` con consultas Drizzle (`eq`, `and`, …) según `specs/001-directory-explore-ui/contracts/api-directorio-guia.md` (solo publicados)
- [x] T012 Implementar `GET /v1/directory/cities/by-slug/:countryCode/:citySlug` en `directory.service.ts` con Drizzle; **404** si no existe o no está publicada
- [x] T013 Implementar `GET /v1/directory/cities/:cityId/guide-items` con paginación (`limit`/`cursor`) y **filtro estricto por `city_id`** en `directory.service.ts` usando Drizzle
- [x] T014 Configurar validación global (`ValidationPipe`) y filtro de excepciones JSON (`code`/`message`) en `apps/api/src/main.ts` y `apps/api/src/common/filters/http-exception.filter.ts`
- [x] T015 Habilitar **CORS** desde origen del front local hacia la API en `apps/api/src/main.ts`
- [x] T016 Crear cliente HTTP tipado para el directorio en `apps/web/lib/directory-api.ts` usando `fetch` y `process.env.NEXT_PUBLIC_API_URL`
- [x] T017 [P] Implementar helpers SEO en `apps/web/lib/seo.ts` y metadatos base en `apps/web/app/layout.tsx` (incl. `viewport` y `themeColor` acordes a móvil) alineados con `contracts/rutas-publicas.md`, Principio **VII** (SEO) y **VIII** (móvil)
- [x] T018 [P] Añadir script de **seed** de desarrollo en `apps/api/src/db/seed.ts` (invocable con `tsx` o script npm) que inserte país, ciudades e ítems de guía con **`db.insert(...)`** de Drizzle; documentar comando en `apps/api/package.json`

**Checkpoint**: API responde países/ciudades/ítems; web puede llamar a la API; SEO base listo.

---

## Phase 3: User Story 1 — Llegar a UBICA y explorar ciudades (Priority: P1)

**Goal**: Flujo landing → exploración por país → guía de ciudad con datos del catálogo UBICA (FR-001–FR-003, FR-008 parcial).

**Independent Test**: Desde el navegador, llegar a una guía de ciudad concreta **sin** usar el toggle mapa/info ni el chat.

### Implementation

- [x] T019 [US1] Implementar landing distintiva en `apps/web/app/page.tsx` con propuesta de valor y CTA hacia exploración por ubicación (FR-001, FR-007), **layout legible y táctil en móvil** (FR-008)
- [x] T020 [US1] Implementar `apps/web/app/explore/[countryCode]/page.tsx` que liste ciudades vía API con **estado vacío** si no hay ciudades (FR-002); grid/lista **responsive** sin overflow horizontal en el contenido principal
- [x] T021 [US1] Implementar `apps/web/app/guides/[citySlug]/page.tsx` leyendo `countryCode` desde `searchParams` y resolviendo ciudad con `GET .../cities/by-slug/:countryCode/:citySlug`; cabecera y contenido **usables en pantalla pequeña** (FR-003, FR-008)
- [x] T022 [US1] Añadir `generateMetadata` en `apps/web/app/page.tsx`, `apps/web/app/explore/[countryCode]/page.tsx` y `apps/web/app/guides/[citySlug]/page.tsx` para título y descripción únicos
- [x] T023 [US1] Crear `apps/web/components/directory/CountryCityNav.tsx` con enlaces landing → explore → guides; **objetivos táctiles** adecuados en móvil (Principio VIII)

**Checkpoint**: US1 verificable de extremo a extremo con API + seeds.

---

## Phase 4: User Story 2 — Guía: vista mapa vs informativa (Priority: P2)

**Goal**: Alternar `?view=map` y `?view=info` con layouts distintos y mismos datos de `guide-items` (FR-004).

**Independent Test**: En la URL de guía, cambiar modo y comprobar énfasis visual sin datos contradictorios.

### Implementation

- [x] T024 [P] [US2] Añadir dependencias MapLibre/`react-map-gl` en `apps/web/package.json` y componente `apps/web/components/guide/CityMap.tsx` con carga diferida (`dynamic` de Next)
- [x] T025 [US2] Implementar `apps/web/components/guide/ViewModeToggle.tsx` sincronizado con `searchParams.view` (`map` | `info`) y `useRouter` desde `apps/web/app/guides/[citySlug]/page.tsx`
- [x] T026 [US2] Implementar `apps/web/components/guide/CityGuideShell.tsx`: rama **map-led** (mapa protagonista, lista secundaria) usando mismos ítems que `GET guide-items`
- [x] T027 [US2] En el mismo `CityGuideShell.tsx`, rama **informative-led** (listas/secciones protagonistas, mapa compacto o colapsable)
- [x] T028 [US2] Pasar GeoJSON o props de marcadores desde ítems con `location` en `apps/web/app/guides/[citySlug]/page.tsx` hacia `CityMap.tsx` (sin fuentes de negocio externas)

**Checkpoint**: US2 verificable en desktop y móvil (FR-008).

---

## Phase 5: User Story 3 — Descubrimiento tipo chat (Priority: P3)

**Goal**: Chat de guía contra catálogo UBICA por `cityId`, sesión anónima y mensajes claros sin resultados (FR-005, FR-006).

**Independent Test**: Enviar consultas de prueba contra la API y validar ítems o respuesta explícita vacía (SC-003).

### Implementation

- [x] T029 [US3] Añadir tablas `guide_chat_sessions` y `guide_chat_messages` en `apps/api/src/db/schema.ts` y nueva migración **drizzle-kit** según `specs/001-directory-explore-ui/data-model.md`
- [x] T030 [US3] Implementar `GuideSearchService` en `apps/api/src/directory/guide-search.service.ts` con búsqueda **acotada a `city_id`** (SQL raw con Drizzle `sql` / `ilike` sobre `search_document` y campos indexados, o `pg_trgm` si se configura)
- [x] T031 [US3] Exponer `POST /v1/directory/cities/:cityId/guide-search` en `apps/api/src/directory/directory.controller.ts` con cuerpo `{ sessionId?, message, locale? }` y respuesta `{ reply, items, sessionId }` según contrato
- [x] T032 [US3] Persistir turnos usuario/asistente y `matched_item_ids` en `guide-search.service.ts` con **insert/select Drizzle** sobre las tablas de chat
- [x] T033 [US3] Implementar `apps/web/components/guide/GuideChatPanel.tsx` (lista, input, envío, estados de carga/error) con **input y botón envío usables con teclado virtual** y táctil (FR-008)
- [x] T034 [US3] Integrar `GuideChatPanel` en `apps/web/components/guide/CityGuideShell.tsx` para ambos modos de vista
- [x] T035 [US3] Mostrar **tipo de entidad** por ítem (`business`, `event`, etc.) en tarjetas de resultados dentro del chat en `apps/web/components/guide/GuideChatPanel.tsx`
- [x] T036 [US3] Añadir sugerencias de ejemplo cuando no haya coincidencias en `apps/web/components/guide/GuideChatPanel.tsx`
- [x] T037 [US3] Aplicar **rate limiting** básico al endpoint `guide-search` en `apps/api/src/directory/` (p. ej. `@nestjs/throttler` en el controlador)

**Checkpoint**: US3 cumple FR-005/FR-006 y casos límite del spec (vacío, fallo API).

---

## Phase 6: Polish & cross-cutting

**Purpose**: SEO operativo, UX de fallos, **cumplimiento Principio VIII (móvil)** y documentación.

- [x] T038 Implementar `apps/web/app/sitemap.ts` y `apps/web/app/robots.ts` incluyendo `/`, rutas `/explore/[countryCode]` y `/guides/[citySlug]` publicables según `specs/001-directory-explore-ui/contracts/rutas-publicas.md`
- [x] T039 [P] Añadir `apps/web/app/guides/[citySlug]/loading.tsx` y `apps/web/app/guides/[citySlug]/error.tsx` para fallos de datos y tiempos de carga
- [x] T040 [P] Auditoría **móvil**: breakpoints, sin scroll horizontal en contenido principal, mapa/chat/toggle táctiles en `CityGuideShell.tsx` y `apps/web/app/explore/[countryCode]/page.tsx` (**FR-008**, **SC-005**)
- [x] T041 Actualizar scripts `dev`/`build` en raíz (incl. `turbo`), alinear `specs/001-directory-explore-ui/quickstart.md` (comandos + sección **Verificación móvil**) con el monorepo y migraciones Drizzle (`drizzle-kit`)

---

## Dependencies & Execution Order

### Phase dependencies

- **Phase 1** → **Phase 2** → **Phase 3 (US1)** → **Phase 4 (US2)** → **Phase 5 (US3)** → **Phase 6**
- **US2** depende de datos de guía y página de ciudad de **US1**
- **US3** depende de **US1** (contexto `cityId`) y del listado de ítems; la UI del chat requiere `CityGuideShell` de **US2** para integración completa (**T034**)

### User story order

1. **US1 (P1)**: MVP navegable con SEO básico por ruta.
2. **US2 (P2)**: Mapa + toggle sin cambiar contratos de API salvo query `view` en front.
3. **US3 (P3)**: Búsqueda conversacional en servidor.

### Parallel opportunities

- T005, T006, T017, T018 en paralelo tras existir esqueleto de apps.
- T024 (mapa) puede iniciarse en paralelo a últimos ajustes de US1 si ya hay `guide-items` de prueba.
- T038–T040 en paralelo entre sí una vez estabilizada la guía.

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
| Phase 1 Setup        | 6      |
| Phase 2 Foundational | 12     |
| Phase 3 US1          | 5      |
| Phase 4 US2          | 5      |
| Phase 5 US3          | 9      |
| Phase 6 Polish       | 4      |
| **Total**            | **41** |

### Notas Drizzle

- Scripts típicos en `apps/api/package.json`: `db:generate` (`drizzle-kit generate`), `db:migrate` (`drizzle-kit migrate`), `db:studio` (opcional).
- Tipos inferidos con `typeof schema` para DTOs internos; validación de entrada con **Zod** + `drizzle-zod` opcional en `packages/schemas`.
