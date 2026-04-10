# Inicio rápido: 001-directory-explore-ui

## Prerrequisitos

- Node.js **20+** o **22+** recomendado (LTS). El monorepo usa **npm workspaces** en la raíz; existe `pnpm-workspace.yaml` opcional para quien use pnpm.
- PostgreSQL **15+** con **PostGIS** (p. ej. `docker compose up -d` en la raíz). El `docker-compose.yml` publica el puerto **5433** en el host para evitar colisiones con un Postgres local en 5432.
- Variables: copiar `.env.example` a `.env` en la raíz (o exportar en shell) con al menos `DATABASE_URL`, `NEXT_PUBLIC_API_URL` y opcionalmente `NEXT_PUBLIC_SITE_URL`, `CORS_ORIGIN`.

## Arranque local

1. **Base de datos**: `docker compose up -d` (desde la raíz del repo).
2. **Migraciones** (Drizzle):  
   `cd apps/api && DATABASE_URL=postgresql://ubicax:ubicax@localhost:5433/ubicax npx drizzle-kit migrate`
3. **Seed** (datos de desarrollo):  
   `cd apps/api && npm run db:seed`  
   (requiere `DATABASE_URL` apuntando al mismo Postgres).
4. **Desarrollo** (API + web con Turborepo): desde la raíz, `npm run dev`.  
   - API: `http://localhost:4000` (prefijo global `/v1`).  
   - Web: `http://localhost:3000`.
5. Rutas útiles:
   - `http://localhost:3000/` — landing  
   - `http://localhost:3000/explore/ES` — ciudades  
   - `http://localhost:3000/guides/madrid?countryCode=ES&view=map` — guía (mapa)  
   - `http://localhost:3000/guides/madrid?countryCode=ES&view=info` — guía (informativo)

### Scripts útiles (API)

- `npm run db:generate` — generar migraciones SQL con drizzle-kit.  
- `npm run db:migrate` — aplicar migraciones.  
- `npm run db:push` — empujar esquema (solo desarrollo).  
- `npm run db:seed` — datos de prueba.

## Datos de prueba

- El seed inserta país **ES**, ciudades **Madrid** y **Barcelona** e ítems de guía de ejemplo. No sustituye el contrato de producción.

## Smoke manual

- [ ] Landing → país → guía sin errores de red para rutas felices.  
- [ ] Estado vacío cuando el país no tiene ciudades publicadas.  
- [ ] Alternancia mapa / informativo estable y URL coherente (`?view=map|info`).  
- [ ] Chat: consultas de prueba devuelven JSON coherente o mensaje explícito de sin resultados (**SC-003**).  
- [ ] Títulos de documento distintos por ruta (inspección HTML).  
- [ ] Simular fallo de API: UI muestra error o reintento sin bloqueo confuso del resto del sitio cuando el spec lo permita.

## Verificación móvil (Principio VIII / SC-005)

Probar en **dispositivo real** o herramientas de desarrollo con viewport estrecho (p. ej. **390×844**):

- [ ] Contenido principal **sin scroll horizontal** forzado.  
- [ ] Botones y enlaces de flujo crítico con **área táctil** suficiente (p. ej. ≥44×44 px efectivos).  
- [ ] **Mapa**: pan y zoom con gestos; controles del modo mapa/info alcanzables.  
- [ ] **Chat**: campo de texto y envío usables con teclado virtual.  
- [ ] Completar recorrido: explore → guía → toggle mapa/info → mensaje en chat (**SC-005**).

## Referencias

- Contratos: [contracts/api-directorio-guia.md](./contracts/api-directorio-guia.md), [contracts/rutas-publicas.md](./contracts/rutas-publicas.md).
