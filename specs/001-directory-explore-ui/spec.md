# Especificación de funcionalidad: Exploración del directorio y guía por ciudad

**Rama de funcionalidad**: `[###-directory-explore-ui]`  
**Creado**: 2026-04-09  
**Estado**: Borrador  
**Entrada**: Descripción de usuario: experiencia principal de UBICA como directorio moderno de negocios y guía urbana; página de exploración por país con ciudades disponibles; página de guía por ciudad con alternancia entre vista orientada al mapa y vista informativa; interfaz tipo chat para buscar direcciones, negocios, eventos, etc.

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia de usuario 1 - Llegar a UBICA y explorar ciudades (Prioridad: P1)

Un visitante abre la experiencia de entrada del producto, entiende qué es UBICA y
accede a una vista de exploración a nivel **país** que lista las **ciudades
disponibles**. Selecciona una ciudad y llega al punto de entrada de la **guía
de esa ciudad**.

**Por qué esta prioridad**: Sin un recorrido claro inicio → país → ciudad, el
resto de la guía (mapa, vistas, búsqueda) carece de contexto; es el embudo
principal.

**Prueba independiente**: Un evaluador puede ir de la página principal a la
guía de una ciudad concreta sin depender del modo mapa ni del chat.

**Escenarios de aceptación**:

1. **Dado** que el visitante está en la página principal, **cuando** recorre la
   pantalla (incluido en **viewport móvil**), **entonces** ve una presentación
   moderna y distintiva de UBICA como directorio y guía urbana y un camino claro
   hacia la exploración por ubicación sin depender solo de interacciones de
   escritorio.
2. **Dado** que el visitante elige explorar por país, **cuando** ve la página de
   exploración del país, **entonces** ve todas las ciudades ofrecidas para ese
   país con información suficiente para elegir una.
3. **Dado** que el visitante selecciona una ciudad, **cuando** carga la guía de
   la ciudad, **entonces** ve contenido pertinente a esa ciudad (nombre, resumen
   y acceso a las funciones de la guía).

---

### Historia de usuario 2 - Guía de ciudad: vista mapa frente a vista informativa (Prioridad: P2)

En la página de guía de una ciudad, el visitante alterna entre un diseño
**orientado al mapa** (énfasis en exploración geográfica) y un diseño
**orientado a la información** (énfasis en listados, destacados y lectura). El
modo activo es evidente y fácil de cambiar.

**Por qué esta prioridad**: El doble modo diferencia la guía para quien prefiere
mapa frente a quien prefiere navegar por contenido, sin duplicar productos.

**Prueba independiente**: Desde la URL o estado de la guía de ciudad, alternar
ambos modos y comprobar que cambia el énfasis del diseño manteniendo el contexto
de ciudad.

**Escenarios de aceptación**:

1. **Dado** que el visitante está en la guía de una ciudad, **cuando** elige el
   modo orientado al mapa, **entonces** el mapa es el foco principal y la
   información de apoyo sigue siendo accesible, **incluido en dispositivo móvil**
   con interacción táctil (p. ej. pan/zoom del mapa).
2. **Dado** que el visitante está en la guía de una ciudad, **cuando** elige el
   modo informativo, **entonces** la información estructurada (secciones,
   listas, destacados) es lo principal y el mapa queda disponible sin dominar la
   vista.
3. **Dado** que el visitante cambia de modo, **cuando** vuelve al modo anterior,
   **entonces** el contexto de ciudad y los listados mostrados son coherentes (sin
   datos contradictorios entre modos).

---

### Historia de usuario 3 - Descubrimiento tipo chat (Prioridad: P3)

El visitante usa una interfaz **conversacional** (estilo chat) para consultar
**direcciones**, **negocios**, **eventos** y otro contenido de la guía. Los
resultados provienen del **catálogo y servicios de UBICA** (directorio y guía),
no de fuentes externas arbitrarias no controladas por el producto. Las
coincidencias vacías o parciales se comunican con claridad.

**Por qué esta prioridad**: La búsqueda con tono conversacional refuerza el
posicionamiento de directorio moderno y puede validarse con reglas de producto
antes de ampliar el alcance.

**Prueba independiente**: Enviar varias consultas de prueba (nombre de negocio,
tipo de evento, fragmento de dirección) y verificar que los resultados
mostrados se alinean con las reglas de inclusión y relevancia definidas para el
catálogo.

**Escenarios de aceptación**:

1. **Dado** que la interfaz tipo chat está disponible, **cuando** el visitante
   pide un tipo de resultado (p. ej. un negocio, un evento, una zona), **entonces**
   el sistema devuelve ítems relevantes del catálogo o un estado explícito de
   «sin resultados», con **área de entrada y envío usables en pantalla táctil
   pequeña**.
2. **Dado** que el visitante acota o hace seguimiento en el mismo hilo, **cuando**
   envía otro mensaje, **entonces** las respuestas son coherentes con el contexto
   de la sesión.
3. **Dado** que una consulta coincide con varias categorías, **cuando** se
   muestran resultados, **entonces** el visitante puede distinguir qué tipo de
   entidad es cada resultado.

---

### Casos límite

- La página de país **no tiene ciudades** publicadas: mostrar un estado vacío
  claro (sin diseño roto) que explique que el contenido llegará o no hay datos en
  ese país.
- Una consulta en el chat **no coincide** con nada: mensaje amable y sugerencias
  de ejemplos de búsqueda acordes al catálogo.
- El visitante **cambia de modo** mapa/informativo con rapidez: la interfaz
  permanece estable; sin paneles duplicados o contradictorios.
- **Nombres muy largos** de ciudad o negocio: el diseño no impide acciones
  críticas (elegir ciudad, cambiar modo, enviar mensaje en el chat).
- **Fallo temporal de datos** (catálogo no disponible): mensaje de error o
  reintento acorde al producto, sin bloquear de forma confusa el resto de la
  experiencia pública cuando sea posible.
- **Viewport muy estrecho o teclado virtual** en móvil: el contenido principal y
  los controles críticos no quedan ocultos de forma permanente; el mapa y el chat
  siguen siendo accionables.

## Requisitos *(obligatorio)*

### Alineación UBICA *(cuando afecte web pública, guía, mapa, chat o dominios)*

Las URL públicas de la página principal, exploración por país y guía por ciudad
deben seguir siendo **rastreables** con **títulos y descripciones** razonables,
comportamiento **canónico** estable ante rutas duplicadas, e impacto documentado
en **sitemap/robots** para esta funcionalidad. El mapa y el chat forman parte de
la experiencia de **directorio/guía**; el diseño de resultados y copys debe
respetar el **ámbito por ciudad y por negocio** (sin dar la impresión de mezclar
datos entre ciudades o entre negocios cuando exista backend multi-tenant).
La experiencia debe cumplir el **Principio VIII** de la constitución: **usable en
móvil** (pantallas estrechas y **interacción táctil**) en landing, exploración,
guía (mapa e informativo) y chat.

### Requisitos funcionales

- **FR-001**: El producto debe ofrecer una **experiencia de entrada principal**
  para UBICA que comunique una propuesta de valor moderna de directorio y guía
  urbana y dirija al visitante hacia la exploración por ubicación.
- **FR-002**: El producto debe ofrecer una **página de exploración por país**
  que liste todas las **ciudades disponibles** para ese país según el **catálogo
  de UBICA** (fuente de datos propia del producto).
- **FR-003**: Cada **ciudad** publicada en el catálogo debe tener una **página
  de guía** alcanzable desde el flujo de exploración por país.
- **FR-004**: Cada guía de ciudad debe permitir **alternar** entre presentación
  **orientada al mapa** y **orientada a la información**, con un control visible
  (p. ej. interruptor, pestañas o equivalente).
- **FR-005**: El producto debe ofrecer una **interfaz tipo chat** utilizable en
  el contexto de la guía donde el visitante pueda buscar o preguntar por
  **direcciones**, **negocios**, **eventos** y entidades soportadas por el
  catálogo de la guía.
- **FR-006**: Los **resultados de búsqueda y navegación** de esta funcionalidad
  deben obtenerse del **sistema UBICA** (API/servicios del directorio y guía);
  no se integran **APIs de terceros** como fuente principal de listados o
  búsqueda de negocios para este alcance, salvo que una especificación posterior
  lo amplíe de forma explícita.
- **FR-007**: El diseño visual debe resultar **elegante, moderno y distintivo**
  frente a un directorio genérico de plantilla, manteniendo legibilidad y
  accesibilidad para las tareas principales (navegar, cambiar vista, usar el
  chat).
- **FR-008**: La experiencia debe ser **amigable para dispositivos móviles** y
  escritorio: **sin scroll horizontal obligatorio** en el contenido principal;
  **objetivos táctiles** adecuados para las acciones esenciales; flujos completos
  en **anchos típicos de smartphone** (elegir ciudad, alternar modo de guía,
  usar el mapa con gestos táctiles, enviar mensajes en el chat). Cumple el
  **Principio VIII** de la constitución UBICA.

### Entidades clave *(si la funcionalidad implica datos)*

- **País**: Nombre visible; conjunto de ciudades mostradas en la exploración por
  país.
- **Ciudad**: Nombre; descripción o eslogan; enlace a la guía; datos opcionales
  para modo informativo (estadísticas, destacados).
- **Ítem de guía**: Marcadores o entradas de listado para negocios, eventos o
  zonas; tipo discriminado; etiqueta legible; relación con mapa y/o listas según
  el modo.
- **Mensaje de chat**: Texto del visitante y respuesta del sistema en la sesión;
  referencias a entidades del catálogo cuando aplique.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **SC-001**: Al menos el **90 %** de participantes en una sesión moderada
  completan **inicio → país → guía de ciudad elegida** en menos de **2 minutos**
  en la primera visita sin ayuda.
- **SC-002**: Al menos el **95 %** de los intentos de **cambio mapa/informativo**
  en la guía tienen éxito a la primera (control visible, resultado predecible).
- **SC-003**: Para un conjunto fijo de **10 consultas guiadas** contra el
  catálogo acordado, el **100 %** devuelve una coincidencia correcta según las
  reglas de producto o un mensaje explícito de **sin resultados** (sin fallos
  silenciosos ni respuestas irrelevantes genéricas).
- **SC-004**: **Subjetivo**: En una revisión de diseño, al menos **4 de 5**
  partes interesadas califican las páginas principal y de país como
  **«claramente modernas / destacan»** frente a un referente de directorio
  genérico (escala Likert o criterio binario acordado antes de la revisión).
- **SC-005**: En prueba moderada en **dispositivo móvil real o emulación**
  (viewport estrecho), al menos **90 %** de participantes completan **elegir
  ciudad desde explore → abrir guía → alternar modo mapa/info → enviar un
  mensaje en el chat** sin ayuda externa (criterio de usabilidad móvil).

## Supuestos

- Un **país principal** en el lanzamiento es suficiente; otros países pueden
  reutilizar los mismos patrones.
- El **catálogo** (países, ciudades, ítems de guía) lo suministra la plataforma
  UBICA; la exactitud geográfica depende de los datos cargados, no de esta
  especificación de interfaz.
- **No se requiere autenticación** para navegar por la guía ni usar el chat en
  este alcance.
- **Idioma**: la interfaz principal en un solo idioma (p. ej. español o inglés);
  la localización multi-idioma queda fuera salvo decisión global del producto.
- Las expectativas de **SEO** siguen la constitución del proyecto para páginas
  públicas; los textos exactos de metadatos pueden cerrarse en la planificación
  de implementación.
- La **disponibilidad y latencia** del catálogo cumplen niveles acordados en
  operación; esta especificación no fija SLA numéricos salvo los criterios de
  éxito anteriores.
- Los navegadores móviles objetivo son los **actuales en iOS Safari y Chrome
  Android**; no se exige soporte de navegadores legacy en móvil.
