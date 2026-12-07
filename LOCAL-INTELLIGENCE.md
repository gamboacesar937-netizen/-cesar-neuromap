# CESAR NEUROMAP OS 4.1 — COGNITIVE CORE / LOCAL INTELLIGENCE (fase 2)

Actualización estática de FOUNDATION 4.0. No contiene una base de conocimientos personal, claves API, rastreadores, bibliotecas CDN ni servicios remotos. La base IndexedDB y el respaldo JSON v1 se conservan sin cambios. El motor local es extractivo, no un LLM, y no verifica hechos ni puede garantizar que una coincidencia semántica conteste la pregunta. No crea ni modifica memorias, sinapsis, vistas ni historial al consultar.

## Actualizar

1. En 4.0, exportar un respaldo JSON y conservarlo fuera de GitHub. Anotar número de memorias y conexiones.
2. Descomprimir el ZIP y subir todos sus archivos a la raíz del mismo repositorio. No importar el MEMORY PACK de nuevo, no vaciar almacenamiento ni desinstalar la PWA.
3. Esperar la publicación de Pages; cerrar pestañas viejas y abrir la aplicación. Comprobar `v4.1 · FASE 2` en encabezado. Si muestra 4.0, comprobar Actions, cerrar y reabrir. No borrar datos del sitio.
4. Datos → Verificar IndexedDB; confirmar mismos datos, exportar un nuevo JSON si es necesario.
5. Abrir Consulta y efectuar las pruebas de aceptación abajo. Dejar cargar online una vez para que el nuevo service worker precachee también el motor y su Worker.

## Cómo consulta

- Las palabras se normalizan (acentos, variantes expresamente definidas, algunos plurales), se filtran por área opcional y se ponderan títulos, etiquetas, contenido y estado mediante frecuencia documental. La inferencia automática de área es heurística; puede sobrelimitar una búsqueda. Se puede seleccionar un área manualmente o reformular la consulta.
- Se requieren todos los términos temáticos en una misma memoria para mostrarla como evidencia. Las preguntas de precio, fecha y kilometraje aplican filtros de patrones en los fragmentos. Esto NO demuestra que un valor se refiera exactamente al objeto preguntado o sea el más reciente. No se extraen ni inventan valores para rellenar una respuesta. Preguntas complejas, sinónimos no cubiertos y vocabulario ambiguo pueden generar falsos negativos o resultados poco pertinentes.
- Se muestran hasta cinco coincidencias directas, con textos literales, rangos de caracteres, identificador de memoria, fecha de edición, estado, fuente declarada y advertencias de revisión. Notas archivadas e índices de inicio se excluyen. Para notas largas se muestran hasta dos fragmentos; abrir la nota para leer contexto completo.
- Las coincidencias parciales y asociaciones existentes se muestran separadamente, nunca en el contexto de evidencia. La ausencia de coincidencias suficientes produce «No encontré nada». No equivale a afirmar que el dato no exista en absoluto.
- El Worker se inicia al consultar y termina al responder o cancelar. No añade trabajo al ciclo de animación de brain.js. Si el Worker falla, se muestra el error; no se recurre a internet. El contexto exportable aplica la máscara de secretos anterior (es heurística, no garantiza eliminación de datos sensibles); revisar antes de compartir.
- Los botones de activación y lectura reutilizan la interfaz anterior. La lectura requiere una voz local en español. Dictado, IA remota, sugerencias de conexiones nuevas y aprobación de borradores quedan para las siguientes fases.

## Archivos

Nuevos: cognitive.js (motor puro), cognitive-worker.js (ejecución aislada), cognitive-ui.js (citas y consulta), tests-cognitive.cjs y tests-cognitive-ui.cjs. Cambios: index.html, upgrade.js (arranque y sustitución del manejador anterior), style.css (solo estilos de consulta), sw.js y manifest.webmanifest (versionado y recursos offline). app.js, storage.js, brain.js, engine.js y extras.js son idénticos a 4.0. FOUNDATION.md y TEST-FOUNDATION.md conservan la documentación previa.

## Pruebas de aceptación en Android

1. Confirmar 50 memorias/102 sinapsis si no se hicieron otros cambios; verificar IndexedDB.
2. «¿Cuándo fue la última afinación de mi Meriva?» → debe incluir nota Afinación Meriva 2005, 181,882 km y fuente. No interpretar otros textos como confirmación de fecha más reciente.
3. «¿A qué kilometraje cambié la banda de distribución de mi Meriva?» → nota Banda de distribución: historial, aproximadamente 179,000 km.
4. «¿Qué mantenimiento le falta a mi Meriva?» → nota Pendientes actualizados antes del viaje; comprobar estados reales.
5. «¿Cuánto cuesta el filtro de cabina de mi Meriva?» → si tu base no tiene ese precio, debe abstenerse y mostrar parciales, sin inventar.
6. «¿Cuántos caballos tiene mi Meriva?» → abstención si no se ha registrado ese dato.
7. Abrir una fuente y verificar que coincide literalmente; volver a Consulta y activar el cerebro. Cambiar la pregunta debe limpiar la evidencia anterior.
8. Comparar exportaciones JSON antes y después de consultar: las consultas no deben cambiar los datos. Si editas una nota deliberadamente habrá cambios esperados.
9. Con el SW instalado y la aplicación ya cargada online, activar modo avión, cerrar/reabrir y hacer consultas. Verificar que se puede guardar una nota de prueba como en 4.0 y luego eliminarla de manera explícita.
10. Comparar FPS con 4.0 en el mismo teléfono, vista, calidad y número de notas. No se garantiza 30 FPS sin medir.

## Pruebas en Node (usar un respaldo privado, no subirlo a GitHub)

```
node tests-cognitive.cjs /ruta/privada/CESAR-MEMORY-PACK-1.0.json
node tests-cognitive-ui.cjs /ruta/privada/CESAR-MEMORY-PACK-1.0.json
node tests-storage.cjs /ruta/privada/CESAR-MEMORY-PACK-1.0.json
node tests.cjs
node tests-v3.cjs
```

Las primeras dos pruebas usan el contenido de MEMORY PACK 1.0 y esperan sus títulos y datos originales. Las pruebas UI/almacenamiento usan dobles; no certifican un navegador real. Ver TEST-RESULTS.md.
