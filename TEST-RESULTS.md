# Fase 1 — resultados y límites

Ejecutado en Node con los archivos de esta entrega:

- 12 comprobaciones del motor de búsqueda de 3.1.
- Geometría y proyección: 1,080 posiciones.
- Motor de almacenamiento simulado, con el MEMORY PACK existente (50 memorias; se conserva el JSON privado fuera de este paquete).
- Migración con campos íntegros y copia original; revisión y checkpoint; guardado rechazado en pestaña antigua; recarga simulada; fallo de cuota simulado sin cambiar la cabecera; rechazo de truncamiento, campos desconocidos y duplicados; restauración anterior; conflicto de localStorage antiguo; resolución explícita; base antigua corrupta sin sobreescritura y recuperación con un respaldo válido.
- Comprobación de sintaxis de todos los JS y comparación de brain.js y engine.js con 3.1.

No se ejecutó una prueba integral en un origen web real: Chromium rechazó la navegación con ERR_BLOCKED_BY_ADMINISTRATOR. Las pruebas del doble no certifican el comportamiento real de IndexedDB, la descarga de archivos, el service worker, el modo offline, la persistencia tras cierre de navegador ni el rendimiento móvil. Son tareas de aceptación obligatorias. No se publicó automáticamente el repositorio.
