# Pruebas de QA · Keypoint Hub Providencia

Scripts usados para el informe de QA (`docs/informe-qa.pdf`). Requieren Node 20+ y Playwright con Chromium (`npm i -D playwright axe-core` en una carpeta de pruebas).

> **Solo contra una base de prueba.** `seguridad.mjs`, `carga.mjs`, `carga-escalas.mjs` y `base-de-datos.mjs` inician sesión con las cuentas de ejemplo (`node server/init-db.mjs --demo`), registran entradas e intentan contraseñas incorrectas. Nunca contra la base del Hub.

| Script | Qué revisa | Cómo se ejecuta |
|---|---|---|
| `node tools/test-core.mjs` | Reglas del núcleo (reservas, dos pasos, pasantía, borrado, edades, pisos…) | sin servidor |
| `mensajes.mjs` | Qué mensajes de error tienen traducción al inglés y portugués | `node tools/qa/mensajes.mjs` |
| `idiomas.cjs` | Textos que siguen en español en la app de usuarios en inglés y portugués, ayudas incluidas | demo servida en `HUB_URL` (por defecto `http://localhost:8765/`) |
| `accesibilidad.cjs` | axe-core (WCAG 2 A y AA) en tema claro y oscuro, todas las pantallas por rol | demo en `HUB_URL` |
| `responsive.cjs` | Desborde horizontal en 320, 375, 768, 1024 y 1920 px; `LX=en` o `LX=pt` revisa la app de usuarios en ese idioma | demo en `HUB_URL` |
| `seguridad.mjs` | Permisos por credencial, datos filtrados, tokens alterados, CORS, rutas, subidas, CSP, intentos fallidos, inyección SQL | servidor con base de prueba en `HUB_API` (por defecto `http://localhost:8080`) |
| `funciones-2.7.cjs` | Listas dentro de ventanas, eliminar y restablecer cuenta, pedir eliminación de datos, periodo de certificaciones (navegador, con axe) | demo en `HUB_URL` |
| `cuentas.mjs` | Lo mismo contra el servidor real: sesiones, códigos por correo, correos automáticos, permisos de penalización y sesiones dentro del periodo | servidor con base de prueba **recién creada** en `HUB_API`; lee los códigos con `psql` usando `DATABASE_URL` |
| `node tools/test-form.mjs` | Formulario de registro configurable: campos del perfil (etapa 1) y preguntas agregadas con su análisis (etapa 2) | sin servidor |
| `formulario.cjs` | Lo mismo en el navegador: pantalla de administración, registro, completar perfil, idiomas, Datos, descargas, axe y tamaños. `ETAPA=1` o `ETAPA=2` corre solo una etapa | demo en `HUB_URL` |
| `formulario.mjs` | Lo mismo contra el servidor real: migración, permisos, respuestas cifradas en PostgreSQL, lo que recibe cada credencial y persistencia al reiniciar | inicia el servidor por su cuenta (puerto 8080) con `DATABASE_URL` y `DATA_KEY` de una base de prueba |
| `node tools/test-legal.mjs` | Términos al registrarse, textos legales en 3 idiomas, contacto configurable, avisos por correo con baja firmada y texto alternativo | sin servidor |
| `legales.cjs` | Lo mismo en el navegador: pie, documentos, casilla sin marcar, navegación con teclado (saltar al contenido, ventanas, foco, plano, menú), contacto en Reglas, texto alternativo, vista previa del correo y baja, idiomas y axe | demo en `HUB_URL` |
| `servidor-legal.mjs` | Lo mismo contra el servidor real: migración, pie de los correos, cabeceras `List-Unsubscribe`, `/api/baja` (GET muestra, POST da de baja), persistencia al reiniciar | inicia el servidor (puerto 8080) con `DATABASE_URL` y `DATA_KEY` de una base de prueba; guarda los correos en `/tmp/hubmail` con `MAIL_TEST_DIR` |
| `sincronizacion.mjs` | Sincronización por cambios: después de cada acción, los datos armados con los cambios son idénticos a una carga completa (administración, recepción, usuaria y analista); mide los KB de cada respuesta | servidor en `localhost:8080` con base de demostración recién creada |
| `carga-inicial.mjs` | Imágenes por `/api/blob` (idénticas, en caché, 404 si no existen), sin fotos de otras personas, ingreso liviano + historial = vista completa, tamaños | servidor en `localhost:8080`, base de demostración |
| `carga-rapida.cjs` | En el navegador con red lenta (`LAT`, por defecto 400 ms): ingreso al instante con la vista guardada, «Cargando tus datos…», historial después, barra de trabajo, respuesta inmediata | servidor + app en `HUB_URL` apuntando a él |
| `seo.cjs` | Metadatos y datos estructurados, contenido sin JavaScript, página con el servidor apagado, tarjeta del Hub en 3 idiomas, lector de QR bajo demanda | `HUB_PROD_URL` (web/ apuntando a un servidor, puede estar apagado) y `HUB_URL` (demo) |
| `carga.mjs` | 50 sesiones simultáneas pidiendo datos, escaneos de recepción y datos de administración | servidor con base de prueba en `HUB_API` |
| `carga-escalas.mjs` | 50, 100, 150 y 300 sesiones que leen y guardan a la vez, con escaneos en paralelo: latencia, errores y conexiones abiertas en PostgreSQL | servidor con base de prueba en `HUB_API`, base `PG_DB` (por defecto `hubqa`) |
| `demo-sin-servidor.cjs` | Botón «Probar la demostración» cuando el servidor no responde: barra y distintivo DEMO, volver al sistema, recepción sin botón, fila de escaneos separada, idiomas y accesibilidad | `web/` servido con `config.js` apuntando a un servidor apagado, en `HUB_URL` |
| `base-de-datos.mjs` | Reinicia y apaga PostgreSQL con el servidor encendido: el servidor sigue vivo, responde 503 con mensaje claro, la memoria no se adelanta a la base y vuelve a guardar al volver la base. **Reinicia PostgreSQL** | servidor con base de prueba; comandos en `PG_RESTART`, `PG_STOP`, `PG_START`, `PG_QUERY` |

Para servir la demo: copia `web/` a una carpeta de pruebas, cambia su `config.js` por `window.HUB_CONFIG = null;` y ejecuta `python -m http.server 8765` dentro de ella.
