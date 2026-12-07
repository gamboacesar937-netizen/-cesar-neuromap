# CESAR NEUROMAP OS 3.0 — BRAIN VISUAL CORE

Aplicación local de gestión de conocimiento. Visualización tridimensional procedural de una corteza cerebral con hemisferios, cerebelo, tronco, pliegues, neuronas por categoría y pulsos sobre conexiones reales. No es un modelo biológico ni una simulación de pensamientos. Utiliza geometría 3D proyectada en Canvas 2D, sin WebGL, CDN, dependencias externas o claves de API.

## Actualizar desde 2.0
1. En la aplicación anterior: Datos → Exportar respaldo JSON. Guarda el archivo privado.
2. Descomprime el ZIP y sube todos los archivos de esta carpeta al mismo repositorio, en la misma raíz y rama que usabas. Reemplaza los archivos existentes, no crees otro repositorio.
3. Cuando GitHub Pages termine de publicar, cierra todas las pestañas y vuelve a abrir la misma dirección. Si ves 2.0, recarga y vuelve a cerrar y abrir una vez más. No borres el almacenamiento del sitio.
4. Verifica que sigan tus memorias. Se conserva la clave `cesar.neuromap.v1` y el formato de respaldo `version:1`. En la misma procedencia/navegador se espera conservar la base. Si cambiaste de procedencia, restaura tu respaldo.
5. Prueba modo avión después de una carga completa en HTTPS. No se ha verificado offline en un Android real.

## Funciones
- Vista cerebral 3D, rotación, arrastre, pellizco, acercamiento, pantalla completa cuando el navegador lo permite, modo 2D clásico.
- Sinapsis animadas; selector de enlaces y calidad (Eco, Auto, Alta). Hasta 180 memorias por vista; filtra por categoría o búsqueda para ver las demás. Hasta 300 aristas dibujadas (100 en Eco). El navegador pausa la animación al ocultar la página. Se respeta la preferencia de movimiento reducido para el giro inicial.
- Consulta extractiva con fragmentos y fuentes, activación visual de resultados, lectura de evidencia y dictado si el navegador lo permite. El reconocimiento de voz del navegador puede utilizar servicios remotos y requiere consentimiento. No se incluye modelo generativo.
- IA opcional: Ollama en `http://127.0.0.1:11434`, modelo instalado por el usuario, permiso de red local y CORS restringido al origen de la aplicación. El contexto sólo se envía después de confirmar. No se ha probado la conexión real con Ollama en esta versión. Las respuestas generadas pueden equivocarse. No habilites CORS global ni expongas el puerto públicamente.
- Fusión de respaldos: conserva registros existentes, evita duplicados de área/título/contenido normalizados, conserva versiones con contenido diferente como memorias independientes, reasigna IDs en conflicto y remapea enlaces manuales. No incorpora el historial de actividad o asociaciones aprendidas del paquete entrante. Importar respaldo normal sigue reemplazando la base.
- Mantiene edición, historial de texto, buscador, diagnóstico, importación TXT/MD, respaldos cifrados AES-GCM y aprendizaje de asociaciones de v2. La base activa en localStorage **no está cifrada**. No existe sincronización automática con ChatGPT.

## Pruebas
`node tests.cjs` y `node tests-v3.cjs`: motor y geometría. Pruebas en Chromium con viewport móvil y almacenamiento simulado: carga de 50 registros y 102 enlaces del pack, cambio 2D/3D, búsqueda y evidencia, activación, fusión sin duplicar. Navegación localhost bloqueada en el entorno de pruebas: service worker, persistencia real, micrófono, lectura de voz, rendimiento Android y Ollama pendientes de validación en el dispositivo. El HTML autónomo es una vista de prueba, no sustituye el despliegue PWA completo.

Proyecto inspirado en https://github.com/lumiel777/neuromapa; implementación independiente. No incluye el paquete de memorias personales, contraseñas ni datos privados. Los respaldos no deben subirse a un repositorio público.

## 3.1 — Synaptic Life

- Render holográfico con iluminación direccional, pliegues procedurales, tres vistas (holograma, corteza y rayos X).
- Pulsos con estela, anillos al llegar a otra memoria, dendritas ramificadas y animación de creación de memorias.
- Encuadre automático del cerebro; pantalla completa con controles y lectura rápida, con alternativa CSS cuando la API no está disponible.
- Medidor de FPS, adaptación del intervalo de dibujo en Auto, límites de resolución y modo Eco. Impulsos y sonido son opcionales; se respeta la preferencia de movimiento reducido.
- Mantiene `cesar.neuromap.v1` y el respaldo JSON v1. Antes de actualizar exporta tu respaldo; sube todos los archivos al mismo repositorio y abre la misma dirección.
- La corteza es una aproximación procedural artística, no un modelo anatómico validado. No se incorporó un modelo de IA generativa: Ollama sigue siendo opcional y requiere instalación externa. No se cifra la base activa. El rendimiento, la voz y la instalación offline deben confirmarse en el dispositivo.
