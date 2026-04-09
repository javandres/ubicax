# Modelo de datos: directorio y guía por ciudad (001-directory-explore-ui)

**Ámbito**: persistencia en **PostgreSQL** (PostGIS para geometrías). Los DTOs de API deben reflejar estos conceptos; los nombres de tabla pueden adaptarse al estándar del repo (snake_case, prefijos de módulo).

## Entidades de referencia

### País (`countries` o equivalente)


| Campo  | Tipo               | Reglas / notas                                                                                     |
| ------ | ------------------ | -------------------------------------------------------------------------------------------------- |
| `id`   | UUID o bigserial   | PK.                                                                                                |
| `code` | `varchar`          | Código estable (`ISO-3166-1 alpha-2` o convención interna); usado en URL `/explore/[countryCode]`. |
| `name` | `text`             | Nombre visible.                                                                                    |
| `slug` | `varchar` opcional | Si se prefiere URL por slug en lugar de `code`.                                                    |


### Ciudad (`cities`)


| Campo          | Tipo                                         | Reglas / notas                                       |
| -------------- | -------------------------------------------- | ---------------------------------------------------- |
| `id`           | UUID                                         | PK.                                                  |
| `country_id`   | FK → país                                    | Obligatorio.                                         |
| `slug`         | `varchar`                                    | **Único** dentro del país; URL `/guides/[citySlug]`. |
| `name`         | `text`                                       |                                                      |
| `summary`      | `text` opcional                              | Resumen para tarjetas y cabecera.                    |
| `center`       | `geography(Point)` o `geometry(Point, 4326)` | Centro del mapa (PostGIS).                           |
| `bounds`       | `geometry(Polygon, 4326)` opcional           | Encuadre opcional.                                   |
| `published_at` | `timestamptz` opcional                       | Solo ciudades publicadas en explore/guía.            |


### Ítem de guía (`guide_items` o vista sobre negocios/eventos)

Representa filas mostradas en mapa/listas/chat **en contexto de ciudad**. Puede ser:

- **Tabla unificada** con `type` discriminado, o  
- **Vistas** que unan `businesses` (filtrados por ciudad/área), `events`, etc.


| Campo             | Tipo                   | Reglas / notas                                                        |
| ----------------- | ---------------------- | --------------------------------------------------------------------- |
| `id`              | UUID                   | PK.                                                                   |
| `city_id`         | FK → ciudad            | Obligatorio; **toda consulta de guía filtra por ciudad**.             |
| `business_id`     | UUID opcional          | Obligatorio si `type = business`; aislamiento multi-tenant.           |
| `type`            | enum / varchar         | `business`, `event`, `promotion`, `area`, …                           |
| `title`           | `text`                 |                                                                       |
| `description`     | `text` opcional        |                                                                       |
| `location`        | PostGIS punto opcional | Marcador en mapa.                                                     |
| `address_label`   | `text` opcional        | Para búsqueda y UI.                                                   |
| `search_document` | `text` opcional        | Campo denormalizado o `tsvector` para búsqueda full-text en servidor. |
| `published`       | `boolean`              | Solo ítems publicados en guía pública.                                |


### Sesión de chat de guía (opcional, `guide_chat_sessions`)

Para hilos anónimos **por visitante** en una ciudad (sin sustituir `chat_conversations` por negocio del modelo global).


| Campo           | Tipo                       | Reglas / notas         |
| --------------- | -------------------------- | ---------------------- |
| `id`            | UUID                       | PK.                    |
| `city_id`       | FK                         | Ámbito.                |
| `visitor_token` | `varchar` o cookie firmada | Identificador anónimo. |
| `created_at`    | `timestamptz`              |                        |


### Mensaje de chat de guía (`guide_chat_messages`)


| Campo              | Tipo              | Reglas / notas                 |
| ------------------ | ----------------- | ------------------------------ |
| `id`               | UUID              | PK.                            |
| `session_id`       | FK                |                                |
| `role`             | enum              | `user`, `assistant`.           |
| `content`          | `text`            |                                |
| `matched_item_ids` | `uuid[]` opcional | Referencias a ítems devueltos. |
| `created_at`       | `timestamptz`     |                                |


## Relaciones

- País 1—N Ciudades  
- Ciudad 1—N Ítems de guía (siempre filtrado por `city_id`)  
- Sesión de chat N—1 Ciudad

## Reglas de integridad

- `slug` de ciudad único por `country_id`.  
- Ítems tipo `business` con `business_id` NOT NULL y validación de pertenencia al modelo de negocio (mismo tenant).  
- No devolver en API pública ítems con `published = false`.

## Evolución

- Índice **GIST** en `location`; índice **GIN** en `tsvector` si se usa búsqueda full-text.  
- **pgvector** en columna aparte o tabla de embeddings si se añade búsqueda semántica **solo sobre contenido UBICA** del ámbito ciudad.

