# CESAR NEUROMAP OS 2.0

Aplicación personal local, independiente, para Android/Chrome, Windows y Termux. No contiene datos personales reales ni usa API externa. Inspirada en [Neuromapa de lumiel777](https://github.com/lumiel777/neuromapa), licencia MIT; se consultó su README y módulos públicos (`buscador.py`, `aprender_memoria.py`, `choques.py`, `hook_servir.py`). No es un fork: implementación propia en JavaScript y Python; no se pudo clonar el repo desde el entorno de creación.

## Instalación / actualización
1. Exporta un respaldo JSON desde la versión anterior.
2. Descomprime el ZIP y sube sus archivos al mismo repositorio GitHub Pages (raíz de main). Los archivos de pruebas y el importador Python son opcionales para la web.
3. Abre la página y recarga. La base v1 se mantiene si se conserva el mismo origen del navegador; si no aparece, importa el respaldo.
4. Chrome > menú > Instalar aplicación. La PWA necesita HTTPS o localhost. No borres datos del navegador antes de exportar.

## Motor 2.0
- Búsqueda léxica con frecuencia y rareza de términos, pesos por título/etiqueta, expansión por enlaces manuales y asociaciones aprendidas; no usa embeddings ni LLM.
- Evidencia por fragmentos con números de línea, motivo de selección y presupuesto de 3000/6000/12000 caracteres (no tokens). Los resultados no son respuestas verificadas.
- Asociaciones por consultas consecutivas dentro de 10 minutos, peso decae a la mitad cada 14 días; se puede reiniciar. Los pesos anteriores se migran con fecha de importación.
- Diagnóstico por coincidencias de títulos, similitud de vocabulario, antigüedad, enlaces y fuentes. No verifica la verdad de los datos ni corrige automáticamente.
- Importación TXT/MD y resolución de enlaces [[título]] inequívocos entre notas.
- Respaldo opcional AES-256-GCM con PBKDF2-SHA256 de 600000 iteraciones, sal e IV aleatorios. Solo cifra archivos exportados, no la base local. No hay recuperación de contraseña.
- Detección optimista de cambios externos y edición desactualizada. No garantiza transacciones atómicas entre pestañas simultáneas.
- Exportación de contexto con redacción básica de patrones de secretos. Revisar manualmente antes de compartir; no es un filtro infalible.

## Termux (opcional)
`pkg install python` (si no está instalado). Copia `termux_import.py` a Termux y ejecuta, por ejemplo:
```
python termux_import.py ~/CESAR-OS ./respaldo-cesaros.json --area 'CESAR OS'
```
Lee solo la carpeta elegida; omite enlaces simbólicos, directorios ocultos y nombres típicos de secretos, archivos excesivamente grandes. No lee chats automáticamente, no vigila en tiempo real ni ejecuta código encontrado. Revisa el JSON antes de importar: puede contener secretos que no reconozca. Importar respaldo reemplaza la base, exporta antes de hacerlo. Si prefieres agregar notas sin reemplazar, usa importación TXT/MD desde la interfaz.

## Pruebas y límites
`node tests.cjs` para el motor. Interfaz móvil comprobada en Chromium con almacenamiento simulado: creación, edición, historial, búsqueda, diagnóstico y exportación/importación JSON. El modo offline PWA y persistencia real en Android quedan por comprobar. Base localStorage limitada por el navegador; 1000 notas es límite lógico, no garantía de capacidad. Sin integración automática con ChatGPT ni Claude; copia el contexto de forma manual.
