# Resultados — PERSONALITY 4.4
- `node tests-personality.cjs`: 12/12 comprobaciones de lógica: validación, almacenamiento separado, error de cuota/JSON, filtro de voces, ausencia de fallback remoto, tono, abstención y lectura literal.
- `node tests-personality-ui.cjs`: 6/6 escenarios DOM/voz simulados (no audio real): inicio sin escritura, prueba sin guardar, guardar explícito, lectura y cancelación, ausencia de voz local, fallo de guardado/restablecimiento.
- Todas las pruebas anteriores ejecutadas con Node: tests-cognitive-ui.cjs, tests-cognitive.cjs, tests-drafts-ui.cjs, tests-drafts.cjs, tests-reasoning-ui.cjs, tests-reasoning.cjs, tests-storage.cjs, tests-v3.cjs y tests.cjs, salida 0. Algunas requieren MEMORY PACK privado fuera del repositorio.
- `node --check` de todos los JS: correcto.
- Chromium mediante Playwright: navegación interceptada de prueba bloqueada por ERR_BLOCKED_BY_ADMINISTRATOR. No se verificó DOM real, IndexedDB real, audio, PWA offline ni FPS Android.
- Comparación binaria de módulos centrales y comprobación de recursos del service worker: verificación al empaquetar.
