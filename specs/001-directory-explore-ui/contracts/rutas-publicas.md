# Contrato: rutas públicas y SEO (001-directory-explore-ui)

Contrato lógico entre **producto / SEO** e **implementación Next.js**. Las rutas exactas pueden ajustarse siempre que se actualicen sitemap, enlaces internos y redirecciones.

## Rutas

| Ruta | Propósito | Índice |
|------|-----------|--------|
| `/` | Landing UBICA | `index, follow` |
| `/explore/[countryCode]` | Listado de ciudades del país | `index, follow` |
| `/guides/[citySlug]` | Guía de ciudad (vista mapa o informativo) | `index, follow` |

**Parámetro de vista** (recomendado): `?view=map` | `?view=info`  
**Canonical**: una sola URL canónica por ciudad; si se usan query params para vista, la canonical **puede** apuntar a la URL sin query o **incluir** la vista por defecto del producto — documentar la elección en implementación (evitar duplicados en sitemap).

## Metadatos mínimos (por página)

- `<title>`: único, descriptivo (incluye marca UBICA o ciudad según página).  
- `meta description`: 1–2 frases, sin keyword stuffing.  
- Open Graph: `og:title`, `og:description`, `og:type=website`; `og:image` cuando haya asset.  
- Datos estructurados: donde aplique `WebSite` en home; para fichas futuras `LocalBusiness` (cuando el contenido sea de negocio real).

## Sitemap y robots

- Incluir `/`, cada `/explore/[countryCode]` activo y cada `/guides/[citySlug]` con contenido publicado.  
- `robots.txt`: permitir rastreo de rutas públicas anteriores; bloquear `/dashboard` y APIs cuando existan.

## Multi-tenant y enlaces a fichas

Las URLs de **sitio por negocio** (`/businesses/[slug]`, subdominio, dominio custom) siguen las reglas de resolución por host/slug del plan de plataforma. La guía por ciudad puede **enlazar** a fichas de negocio con slugs del catálogo UBICA; esos enlaces deben respetar el **ámbito** (misma ciudad / negocio publicado) y la constitución de **tenant**.
