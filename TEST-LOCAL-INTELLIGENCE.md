# Fase 2 — resultados de pruebas

- 18 pruebas de núcleo y Worker simulado en Node: superadas. Incluyen consultas de 50 memorias, abstención por falta de evidencia, acentos, sinónimos, filtro de área, exclusión de archivadas/plantillas, conservación exacta de fragmentos, referencias, separación de asociaciones, base intacta.
- 4 escenarios de integración UI con DOM/Worker simulados: resultado y cita navegable, abstención y limpieza de resultados, descarte cuando cambia revisión, descarte de respuesta obsoleta. Superados.
- Motor previo: 12 comprobaciones; geometría 3D: 1080 posiciones. Superadas.
- Motor de almacenamiento de FOUNDATION: pruebas simuladas de migración, conflicto, restauración y validación, superadas con 50 memorias.
- Igualdad byte a byte de app.js, brain.js, engine.js, storage.js y extras.js con ZIP de fase 1.
- Sintaxis de todos los JavaScript y JSON de manifest: verificada.
- Mediana de búsqueda pura en Node, 30 ejecuciones con 50 notas: aproximadamente 0.35–0.55 ms en este entorno. No mide clonación, interfaz, latencia Worker ni FPS móvil.

Intento de navegación Chromium real en localhost: ERR_BLOCKED_BY_ADMINISTRATOR. Por tanto no se certifica arranque web, Worker real, Service Worker, persistencia en Android ni FPS. Pruebas obligatorias de aceptación en README.md. La fase 2 no se publicó automáticamente.
