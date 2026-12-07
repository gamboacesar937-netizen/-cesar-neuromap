# CESAR NEUROMAP OS 4.2 — NEURAL REASONING (fase 3)

Aplicación estática para GitHub Pages, sin rastreadores, API ni servidor propio. Requiere navegador moderno con IndexedDB, Canvas y Web Workers. Conserva el esquema JSON v1 y la base IndexedDB `cesar-neuromap-core-v1` de FOUNDATION. Este paquete no incluye memorias privadas.

## Actualización
1. En 4.1, exporta un respaldo JSON desde Datos y guárdalo fuera del navegador. No publiques el respaldo en GitHub.
2. Descomprime este ZIP en tu dispositivo. Sube su contenido a la raíz del mismo repositorio, reemplazando archivos anteriores. Conserva la misma URL y origen.
3. Cierra otras pestañas de la aplicación; abre 4.2 después de publicar. Verifica IndexedDB y las cantidades de memorias y enlaces. No borres los datos del navegador.
4. Si falla algo, exporta un respaldo y revisa Datos. No restaures versiones antiguas de la base sin comprobar qué cambios se perderían.

## Sinapsis
Entra a Sinapsis → Analizar conexiones. Puedes filtrar por cualquiera de las áreas de origen/destino. El motor busca coincidencias léxicas normalizadas de títulos, etiquetas y texto, con ponderación por rareza y términos específicos. No es un modelo generativo ni prueba causalidad. Omite índices, plantillas, archivadas, enlaces directos y pares aprendidos ya registrados (incluso si su peso actual es bajo). Prioriza propuestas con dos términos anclados o un término específico y raro presente en títulos/etiquetas de ambas notas. Descarta URLs y términos genéricos; pueden quedar falsos positivos. Las notas completas se consultan en la memoria original.

- Ver neuronas: línea amarilla discontinua temporal en 3D, no guardada, hasta 6.5 s. Requiere que ambos nodos estén en la vista de hasta 180 memorias.
- Aprobar sinapsis: confirma el diálogo; añade un enlace directo mediante la transacción IndexedDB existente. No altera el texto de notas, no añade memorias, no guarda por adelantado. Si otra pestaña modificó la base, la transacción rechaza el guardado. La revisión anterior se conserva según FOUNDATION.
- Descartar: oculta la propuesta durante la sesión; no escribe datos. Restablecer descartes permite verla otra vez. Los descartes se pierden al recargar deliberadamente para no cambiar el formato del respaldo.
- Para eliminar una sinapsis aprobada, edita los enlaces de la memoria de origen o usa la revisión anterior solo si no necesitas conservar cambios posteriores.

El análisis se ejecuta en un Worker bajo demanda; al salir de Sinapsis se cancela un análisis en curso. No hay escaneo por frame. Límites: primeras 400 palabras únicas normalizadas de cada cuerpo, máximo 50 documentos por término, máximo 60,000 pares candidatos, hasta 24 tarjetas; no es una exploración exhaustiva. Se omiten palabras muy frecuentes. En 3D se añade únicamente una rama de dibujo para una vista previa activa y una comprobación de expiración; no se modifica la geometría, el presupuesto de frames ni la calidad automática. No se ha medido el FPS en Android.

## Archivos
Nuevos: reasoning.js, reasoning-worker.js, reasoning-ui.js, tests-reasoning.cjs, tests-reasoning-ui.cjs. Actualizados: index.html, style.css, upgrade.js, brain.js (vista previa únicamente), cognitive-ui.js y cognitive-worker.js (versión URL), sw.js, manifest.webmanifest y documentación. storage.js, app.js, engine.js, extras.js, cognitive.js se conservan byte a byte.

## Pruebas de aceptación en Android
- 50 memorias / 102 sinapsis antes de aprobar; análisis no cambia cantidades.
- Vista previa discontinua sin guardado; regresa a Sinapsis y descarta una propuesta; no cambia la base.
- Aprueba una propuesta válida y verifica el incremento de un enlace directo y su presencia en el mapa.
- Cierra y reabre; verifica IndexedDB y el enlace. Exporta otro respaldo.
- En modo avión, repite análisis y consulta; comprueba los FPS en el mismo modo gráfico anterior.
- Si no hay resultados, usa otra área o añade notas manuales; no hay garantía de sugerencias en todas las áreas.

Pruebas automatizadas: Node.js, scripts tests*.cjs. Para las que usan el MEMORY PACK, proporciona la ruta de tu archivo privado como argumento (las pruebas por defecto buscan ../CESAR-MEMORY-PACK-1.0.json). Los resultados son de lógica pura y dobles de DOM/Worker/IndexedDB; no equivalen a un ensayo real en Android. Consulta TEST-RESULTS.md. La siguiente fase, borradores de memoria, queda pendiente de aceptación.
