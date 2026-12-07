# CESAR NEUROMAP OS — COGNITIVE CORE 4.0 · FOUNDATION (fase 1)

Versión experimental de migración de almacenamiento, derivada de Synaptic Life 3.1. No incorpora IA generativa nueva. `brain.js` y `engine.js` son idénticos a 3.1. Funciona como sitio estático; no requiere servidor de aplicación, cuenta, CDN ni rastreadores. GitHub Pages aloja los recursos públicos; los datos no se suben. No contiene datos personales, claves o el MEMORY PACK.

## Antes de actualizar (obligatorio)

1. Desde 3.1 en **el mismo Chrome/PWA**, abre Datos → Exportar respaldo JSON. Comprueba que el archivo se descargó y tiene tus memorias; haz otra copia fuera del navegador, en un medio privado. Si quieres, crea además un respaldo cifrado y conserva la contraseña.
2. Cierra otras pestañas/PWA de Neuromap. No borres datos del sitio ni desinstales la aplicación. No subas los respaldos a GitHub.
3. Descomprime el ZIP y sube todos los archivos a la raíz del mismo repositorio `-cesar-neuromap`, reemplazando los existentes. No cambies dominio, ruta ni perfil del navegador. Espera el despliegue de GitHub Pages. Cierra y vuelve a abrir la app; si aún ves 3.1, recarga con conexión y vuelve a abrir. El service worker anterior puede servir una copia en caché hasta que se actualice. No elimines los datos para forzar la actualización.
4. Confirma el encabezado `v4.0 · FASE 1` y entra en Datos → Verificar IndexedDB. Comprueba las memorias, enlaces, historial y asociaciones respecto al respaldo previo. El contador de enlaces directos puede contar aristas dirigidas; compáralo con el equivalente de la versión anterior, no necesariamente con el contador de la vista 3D.
5. Exporta otro JSON desde 4.0 y conserva ambos. No continúes a fase 2 hasta completar las pruebas de aceptación.

## Qué cambia

- La clave antigua `cesar.neuromap.v1` de localStorage se lee, pero no se modifica ni se borra.
- IndexedDB `cesar-neuromap-core-v1` (versión de esquema 1), almacén `snapshots`. Registros `head` (base activa y revisión), `legacy` (texto de la copia antigua de referencia), `migration` (texto original y copia inicial) y `previous` (última revisión antes de un cambio de contenido).
- La migración crea las copias en una única transacción y verifica su lectura. Si el JSON existente es ilegible o incompatible, no se crea una base de ejemplo encima. El modo solo lectura permite exportar la copia antigua; se puede inicializar explícitamente desde un JSON válido si no existe una cabecera IndexedDB. Si una cabecera existente es inválida, no se sobrescribe automáticamente; exporta la copia de emergencia y solicita ayuda antes de reparar.
- Escrituras asíncronas con control de revisión dentro de la transacción. Una segunda pestaña con datos obsoletos no puede sobrescribir la primera. Recarga para volver a leer la revisión actual. Si una versión vieja escribe localStorage, el sistema bloquea guardados y pide resolución explícita. Exporta ambas copias y cierra la versión vieja antes de usar «Resolver conflicto con versión antigua». La resolución no fusiona automáticamente los cambios viejos; puedes fusionar su JSON después si lo revisaste.
- Los respaldos JSON siguen siendo `version:1` y contienen todas las notas, sus IDs, textos, etiquetas, enlaces, estados, fechas, historial, actividad, pares aprendidos y sus fechas. La importación de reemplazo no altera el contenido importado salvo rellenar campos opcionales faltantes del formato antiguo. Si un campo presente se truncaría, se descartaría o es incompatible, se rechaza la importación. Se conserva la revisión previa y se pide confirmación.
- La fusión existente mantiene notas locales, evita duplicados por área/título/texto y remapea enlaces. No fusiona las asociaciones aprendidas ni la actividad del paquete entrante, y las coincidencias conservan sus metadatos locales. Usa **Importar respaldo JSON**, no fusión, para restaurar una copia completa. La fusión no sustituye un respaldo.
- Los respaldos cifrados siguen usando AES-GCM y PBKDF2 de 3.1. La base activa y las copias internas NO están cifradas. Los archivos JSON normales contienen texto legible.
- El aprendizaje por simple visita, el dictado de navegador y Ollama se pausan en esta fase. Las asociaciones y contadores anteriores se conservan. Las sugerencias nuevas requerirán aprobación en las próximas fases. Se mantiene lectura de evidencia si el navegador ofrece una voz local en español.
- El service worker usa una caché nueva y recursos versionados. Se mantienen cachés anteriores; no toca los datos. La política CSP impide conexiones a otros orígenes desde la página. No se hacen peticiones de IA.

## Pruebas de aceptación en Android

Hazlas en este orden, conservando el JSON previo de 3.1.

1. Verifica IndexedDB: la aplicación debe indicar la base activa y el recuento correcto, sin mensajes de solo lectura. Comprueba una nota con historial y enlaces.
2. Crea una nota llamada `PRUEBA FOUNDATION`, con texto no privado. Guarda, cierra todas las ventanas y vuelve a abrir. La nota debe permanecer.
3. Exporta el JSON nuevo. Restaura la revisión anterior desde Datos: la nota de prueba debe desaparecer si no hubo otras ediciones; puedes recuperar la revisión reemplazada. No pruebes «Vaciar base activa» con tus datos reales.
4. Importa deliberadamente un archivo JSON inválido (por ejemplo `{}`) y comprueba que no se modifica la base. Prueba una exportación/importación completa únicamente con el respaldo comprobado y después de otra exportación.
5. Abre dos pestañas de 4.0; guarda en la primera y luego intenta guardar desde la segunda sin recargar. Debe rechazar el guardado desactualizado; recarga la segunda. No cierres un borrador sin copiarlo si aparece el aviso.
6. Una vez registrada la PWA y abierta al menos una vez con conexión, activa modo avión; cierra y abre desde el icono, consulta una memoria y comprueba que guardas la nota de prueba. No borres datos para realizar la prueba.
7. Solicita persistencia desde Datos. Puede ser denegada por el navegador; no sustituye las copias descargadas.
8. Comprueba FPS en las mismas condiciones de 3.1 (50 memorias, 102 sinapsis, misma vista y calidad, teléfono sin ahorro de batería). La fase 1 no modifica el render; no se promete un mínimo de FPS sin medición real. Si baja apreciablemente, no avances a fase 2.

## Recuperación

Si algo no coincide, no borres ni importes a ciegas. Exporta la base activa y la copia original de migración. El respaldo previo a la actualización es la recuperación más segura. Si IndexedDB no está disponible, no se escribe silenciosamente en localStorage; corrige el bloqueo y recarga. El historial interno comparte el mismo almacenamiento y puede desaparecer al borrar datos del sitio, por cuotas o eliminación por el navegador. Conserva copias externas. El almacenamiento es por origen/perfil; otras páginas del mismo origen de GitHub Pages podrían acceder a él, así que evita alojar código no confiable en el mismo origen. El modo incógnito no es un respaldo.

Si necesitas volver a 3.1, primero descarga el JSON más reciente de 4.0. La versión 3.1 no lee IndexedDB; vería la copia antigua de localStorage y no las nuevas ediciones. No retrocedas sin exportar. Cierra la versión antigua antes de volver a 4.0 y revisa conflictos.

## Pruebas de desarrollo

- `node tests.cjs` (búsqueda y conexiones previas).
- `node tests-v3.cjs` (geometría del cerebro).
- `node tests-storage.cjs` (almacenamiento simulado, datos sintéticos).
- `node tests-storage.cjs /ruta/a/respaldo.json` (misma prueba con una copia privada; no publiques el archivo).

Las pruebas de almacenamiento usan un doble de IndexedDB con transacciones en memoria, no el navegador real. El entorno de pruebas bloqueó la navegación web local en Chromium. Ver TEST-RESULTS.md. La migración real, la descarga de respaldo, el modo offline y el FPS Android deben pasar las pruebas de aceptación antes de declarar la fase terminada.

Inspirado en https://github.com/lumiel777/neuromapa; implementación independiente. El visualizador representa conocimiento, no anatomía o pensamientos biológicos.
