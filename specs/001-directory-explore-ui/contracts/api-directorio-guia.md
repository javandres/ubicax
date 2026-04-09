# Contrato API: directorio y guía por ciudad (borrador)

Versión orientativa para **NestJS** (`apps/api`). Los paths y nombres pueden ajustarse si el repo usa prefijo global (`/v1/...`) o convención REST distinta.

## Principios

- Todas las respuestas de listado/búsqueda de **guía** incluyen **ámbito explícito** (`countryCode`, `cityId` o `citySlug` en ruta o query).  
- **FR-006**: los cuerpos de negocio/eventos provienen de la base UBICA; no de agregadores externos.  
- Errores: JSON con `code`, `message` legible; `404` recurso inexistente; `503` / reintento cuando la base no esté disponible.

## Endpoints sugeridos

### `GET /directory/countries`

Lista países con al menos una ciudad publicada (o todos, según regla de producto).

**Respuesta 200**: `{ "items": [ { "code": "ES", "name": "España" } ] }`

### `GET /directory/countries/:countryCode/cities`

Ciudades publicadas del país.

**Respuesta 200**: `{ "items": [ { "id": "uuid", "slug": "madrid", "name": "Madrid", "summary": "..." } ] }`  
**404**: país desconocido o sin contenido.

### `GET /directory/cities/by-slug/:countryCode/:citySlug`

Resolución de ciudad para hidratar la guía (validar unicidad de slug por país).

**Respuesta 200**: ciudad + metadatos (`center`, `bounds` como GeoJSON opcional).  
**404**: no publicada o no existe.

### `GET /directory/cities/:cityId/guide-items`

Query opcionales: `type`, `bbox`, `limit`, `cursor`.

**Respuesta 200**: lista paginada de ítems con `id`, `type`, `title`, `location` (GeoJSON), `businessId` si aplica.

### `POST /directory/cities/:cityId/guide-search` (chat / búsqueda conversacional)

**Cuerpo** (ejemplo):

```json
{
  "sessionId": "uuid-opcional",
  "message": "cafeterías cerca del centro",
  "locale": "es"
}
```

**Respuesta 200**:

```json
{
  "reply": "Texto breve para el usuario",
  "items": [ { "id": "uuid", "type": "business", "title": "..." } ],
  "sessionId": "uuid"
}
```

Reglas: filtrar siempre por `cityId`; no devolver otros negocios fuera de ámbito; si no hay coincidencias, `items: []` y `reply` con mensaje explícito de sin resultados.

## Autenticación

- Endpoints anteriores **públicos** (visitante sin login), alineado con el spec.  
- Rate limiting recomendado en `guide-search` para abuso.

## Versionado

- Prefijo `/v1` recomendado cuando el monorepo estabilice la API pública.
