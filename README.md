# CESAR NEUROMAP OS 4.4 — PERSONALITY
Fase 5, actualización de 4.3. Mismo repositorio, mismo origen, GitHub Pages. Exporta primero tu respaldo JSON privado desde Datos. No borres los datos del sitio y no publiques respaldos. Sube los archivos descomprimidos a la raíz del repositorio existente. No se cambia el esquema de IndexedDB ni el formato de respaldo de memorias.

## Identidad
Abre Personalidad, escribe un nombre (máximo 40 caracteres), elige tono Técnico, Cercano o Directo, voz local en español, velocidad y altura. Probar voz utiliza los valores del formulario sin guardarlos. Guardar ajustes aplica la identidad a las consultas. Restablecer identidad restaura solo estos ajustes. Se guardan bajo `cesar.neuromap.personality.v1` en localStorage, separados de la clave antigua de memorias y de IndexedDB. No forman parte del JSON de memorias. Si falla el guardado se avisa y se conservan los anteriores.

## Consulta y voz
El tono cambia exclusivamente el encabezado y la frase introductoria; no modifica la recuperación, citas, fragmentos, abstención ni datos. Leer evidencia pronuncia títulos, fragmentos literales y fuentes registradas de hasta tres resultados; avisa si quedan más. No se lee automáticamente. Detener voz, cambiar vista, cambiar pregunta o invalidar resultados cancela la lectura propia. Solo se ofrecen voces en español con localService=true; no se eligen voces remotas ni se sustituye silenciosamente una voz explícita no disponible. La disponibilidad y la ejecución efectiva dependen del navegador y del motor de voz del dispositivo; comprueba en modo avión. Dictado desactivado: no se habilita reconocimiento remoto. Sin API ni clave ni nuevas llamadas de red.

## Cambios
personality.js (validación, selección de voces, presentación y texto para lectura), personality-ui.js (ajustes y reproducción), index.html y style.css (panel), upgrade.js (integración), cognitive-ui.js (encabezado y tono), sw.js, manifest.webmanifest, referencias de workers con versión nueva. No se modifican storage.js, app.js, brain.js, engine.js, extras.js, cognitive.js, reasoning.js, drafts.js. No hay cálculos de personalidad por cuadro.

## Aceptación en Android
1. Exporta JSON previo y confirma memorias y sinapsis sin cambios.
2. Guarda NEXUS, tono Cercano, vuelve a abrir y comprueba persistencia de ajustes.
3. Haz una consulta conocida: verifica encabezado, citas y texto original. Cambia tono y comprueba que las citas son iguales.
4. Consulta desconocida: verifica «No encontré nada».
5. Si hay voz local, prueba la lectura de evidencia y Detener voz, también en modo avión. Si no hay voz local, la interfaz debe avisar sin recurrir a una voz remota.
6. Restablece identidad: verifica que las memorias no cambian.
7. Comprueba FPS y funciones anteriores. No avances a fase 6 hasta validar.

## Límites
No es una nueva IA generativa. No añade memoria automática ni API. No se puede garantizar la ejecución local del motor de voz más allá de la información localService del navegador. El dictado no se activa. Ajustes separados no cifrados y no incluidos en respaldo de memorias. Prueba real Chromium bloqueada por ERR_BLOCKED_BY_ADMINISTRATOR; las pruebas de interfaz y almacenamiento son simuladas. Android, PWA offline y voz real pendientes. Consulte TEST-RESULTS.md, FOUNDATION.md, LOCAL-INTELLIGENCE.md, NEURAL-REASONING.md y CONTROLLED-MEMORY.md.
