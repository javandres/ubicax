# Inicio rápido: 001-directory-explore-ui

## Prerrequisitos

- Node.js LTS y gestor del monorepo (pnpm/npm/yarn) definido en la raíz.
- PostgreSQL **15+** con extensión **PostGIS** habilitada en la base usada por `apps/api`.
- Variables de entorno: URL de base de datos, URL base de la API para el cliente Next.js (p. ej. `NEXT_PUBLIC_API_URL`).

## Arranque local (objetivo)

1. **Base de datos**: crear DB, aplicar migraciones del módulo de directorio/guía cuando existan (`pnpm --filter api migrate` o comando del repo).  
2. **API**: desde la raíz, arrancar NestJS (p. ej. `pnpm dev --filter api`).  
3. **Web**: arrancar Next.js (p. ej. `pnpm dev --filter web`).  
4. Navegar:
   - `http://localhost:3000/` — landing  
   - `http://localhost:3000/explore/<código-país>` — ciudades  
   - `http://localhost:3000/guides/<slug-ciudad>?view=map|info` — guía  

## Datos de prueba

- Cargar **seed** de al menos un país, varias ciudades e ítems de guía (negocios/eventos) acorde a `data-model.md`.  
- Los seeds forman parte del repo o de scripts de desarrollo; **no** sustituyen el contrato de producción.

## Smoke manual

- [ ] Landing → país → guía sin errores de red para rutas felices.  
- [ ] Estado vacío cuando el país no tiene ciudades publicadas.  
- [ ] Alternancia mapa / informativo estable y URL coherente.  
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
