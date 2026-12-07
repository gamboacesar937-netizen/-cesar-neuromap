# CESAR NEUROMAP OS 4.3 — CONTROLLED MEMORY
Fase 4. Actualización de la versión 4.2. GitHub Pages, mismo origen y repositorio.

## Antes de actualizar
Exporta un JSON desde Datos, guárdalo en privado, descomprime este paquete y sube todos sus archivos al repositorio actual. No publiques el respaldo personal. No borres los datos del sitio. La clave, esquema, motor de IndexedDB y formato JSON de la base no cambian. En una instalación nueva aparecen las memorias de ejemplo; no se incluyen datos personales.

## Uso
1. Abre Borradores. En modo conversación pega texto con roles `Usuario:` y `Asistente:` (también reconoce algunos nombres en español e inglés). Las respuestas del asistente y bloques sin rol reconocido se omiten. En modo apuntes propios separa cada nota con una línea en blanco. No hay acceso automático a conversaciones de ChatGPT ni otras apps.
2. Pulsa Extraer borradores. El análisis local y conservador se ejecuta en un Web Worker. Los borradores son fragmentos literales, no hechos verificados; área y título son sugerencias editables. Máximo 60,000 caracteres por análisis, 30 borradores, 20,000 caracteres por nota. El contador avisa de bloques omitidos, duplicados o fuera de límite; divide textos grandes.
3. Edita título, área, tipo, contenido, fuente y etiquetas. No pegues secretos ni datos sensibles. La detección de algunas palabras y patrones no garantiza privacidad. Las entradas sospechosas se omiten y se comprueban de nuevo al aprobar.
4. Aprueba cada memoria y confirma. Se agrega únicamente esa nota, sin sinapsis automáticas. Si falla la escritura se conserva el borrador. No se sobrescribe ninguna memoria. Una revisión obsoleta se bloquea: copia las ediciones que quieras conservar y vuelve a analizar. Los descartes y Limpiar sesión no modifican la base.
5. Los borradores y el texto de origen son temporales, no se incluyen en los respaldos y se pierden al recargar/cerrar normalmente (el navegador podría conservar el estado de formulario). Limpia la sesión cuando termines. Los datos aprobados se guardan en IndexedDB y se exportan con el respaldo normal.

## Archivos
- drafts.js: extracción, categorías, duplicados y validación antes de guardar.
- drafts-worker.js: análisis bajo demanda, sin llamadas remotas.
- drafts-ui.js: revisión, edición, descarte y aprobación individual mediante commit transaccional existente.
- index.html, style.css, upgrade.js: interfaz e integración.
- sw.js, manifest.webmanifest: versión y caché offline; referencias de workers actualizadas.
- storage.js, app.js, brain.js, engine.js, extras.js, cognitive.js, reasoning.js: sin cambios.

## Límites y pruebas de aceptación
No es IA generativa ni verifica hechos. Puede omitir contenido válido o incluir frases irrelevantes. Los roles pegados pueden ser incorrectos. No hay rastreadores ni API añadida; no hay cifrado de base activa. El importador anterior de TXT/MD sigue siendo una acción explícita separada. La nueva sección no guarda borradores ni aprende automáticamente. No añade procesamiento por cuadro al cerebro; rendimiento Android no medido. El intento de navegador real fue bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR.

Verifica en el teléfono: memorias y enlaces anteriores, extracción sin escritura, edición, rechazo, aprobación individual (+1 memoria, +0 enlaces), persistencia tras recargar, búsqueda con fuente, modo avión y FPS. Exporta otro respaldo tras aprobar. No avances a fase 5 hasta validar.

Documentación histórica: FOUNDATION.md, LOCAL-INTELLIGENCE.md, NEURAL-REASONING.md. Pruebas: `node tests-drafts.cjs`, `node tests-drafts-ui.cjs`, y scripts de regresión existentes. Algunas pruebas anteriores requieren el MEMORY PACK de referencia fuera del repositorio; no lo publiques.
