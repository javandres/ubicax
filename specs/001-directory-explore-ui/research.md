# Investigación y decisiones: 001-directory-explore-ui

**Fecha**: 2026-04-09  
**Actualización**: Alineado con catálogo UBICA vía API (sin datos mock como fuente de verdad).

## 1. Enrutado y marco web

| Decisión | **Next.js App Router** con segmentos dinámicos para país y ciudad. |
|----------|---------------------------------------------------------------------|
| **Fundamento** | Alineación con la arquitectura UBICA, **SEO** por ruta (`generateMetadata`), SSR/ISR para HTML rastreable (Principio VII). |
| **Alternativas** | Pages Router; SPA cliente-only (peor para SEO). |

**Rutas** (convención acordada con `contracts/rutas-publicas.md`):

- `/` — landing UBICA  
- `/explore/[countryCode]` — país y ciudades  
- `/guides/[citySlug]` — guía (modo mapa / informativo + chat)

## 2. Librería de mapas

| Decisión | **MapLibre GL** (`react-map-gl` o equivalente) con teselas OSM u origen con licencia compatible. |
|----------|-----------------------------------------------------------------------------------------------------|
| **Fundamento** | Buena UX visual y rendimiento; **no sustituye** el catálogo de negocios (los puntos vienen de la API UBICA). Cumple el espíritu de **FR-006** (terceros no son fuente de **listados de negocios**). |
| **Alternativas** | Leaflet; proveedor de mapas con API de negocio (evaluar coste y términos). |

## 3. Estado: mapa vs informativo

| Decisión | Preferir **query param** `?view=map` \| `?view=info` (o segmento dedicado) para compartir URL con modo explícito; opcional `sessionStorage` solo como refuerzo UX. |
|----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Fundamento** | URLs estables y canonical claras; analítica por modo. |
| **Alternativas** | Solo estado en cliente (peor compartibilidad). |

## 4. Interfaz tipo chat y fuente de datos

| Decisión | El cliente envía mensajes a **NestJS** (p. ej. `POST` de búsqueda conversacional o turno en sesión anónima); el servidor **consulta el catálogo** filtrando por **`cityId`** (y tipo de entidad), aplica reglas de relevancia (coincidencia de texto, orden, límites) y devuelve **resultados estructurados** + texto de respuesta. Sin LLM obligatorio en V1 de este feature; **pgvector** puede incorporarse después para búsqueda semántica **dentro del catálogo UBICA**. |
|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Fundamento** | Cumple **FR-005**, **FR-006** y **SC-003** con trazabilidad en servidor; evita filtrar datos en cliente como fuente autoritativa. |
| **Alternativas** | Heurística solo en navegador (no recomendada: incumple modelo de catálogo propio); LLM externo como fuente de datos (rechazado para listados). |

## 5. Estilo visual

| Decisión | **Design tokens**, tipografía distintiva, jerarquía clara, motion sutil (**FR-007**, **SC-004**). |
|----------|-----------------------------------------------------------------------------------------------------|
| **Alternativas** | Plantilla genérica sin personalidad. |

## 6. Idioma de UI

| Decisión | Un idioma primario en el primer entregable (coherente con `spec.md`); strings externalizables para i18n futura. |
|----------|------------------------------------------------------------------------------------------------------------------|

## 7. Errores y vacíos

| Decisión | API devuelve **códigos y mensajes** explícitos para “sin ciudades”, “ciudad no encontrada”, “sin resultados de búsqueda” y **5xx** con política de reintento en el cliente (**casos límite** del spec). |
|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|

## 8. Móvil y táctil (Principio VIII)

| Decisión | **Mobile-first** en CSS (Tailwind breakpoints `sm:`+); `viewport` en layout; controles de flujo crítico con altura mínima táctil (~44px); mapa con `touch-action` y contenedor de altura fija o `min-h` en móvil para evitar mapas inutilizables. |
|----------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Fundamento** | Constitución **VIII** y **SC-005**; la guía urbana se usa mayoritariamente en teléfono. |
| **Alternativas** | Solo desktop-first (rechazado). |
