[[INDICE]]

## 1. Resumen

Keypoint Hub Providencia es el sistema web de registro de entradas y reservas del Hub Providencia, un espacio de cowork municipal de dos pisos. Reemplaza el registro con formularios de Google y planillas por una credencial QR personal, reservas desde el teléfono para salas, sala gaming y laboratorios, certificaciones para el uso de máquinas y un panel de datos para la administración. Su cara visible es **Keybot**, la mascota 3D de KeyPoint Systems, que presenta el sistema en videos, stands, presentaciones y trípticos.

Esta bitácora reconstruye, a partir del historial de trabajo, del repositorio y de la bitácora de creación de Keybot, qué se pidió en cada etapa, qué se decidió, qué se entregó y qué problemas aparecieron. Las fechas exactas se conocen desde el 19 de noviembre de 2026 (historial de Git); las etapas anteriores se ubican por mes.

**Estado al cierre de esta bitácora (versión 2.9.6, 2 de diciembre de 2026):**

| Indicador | Valor |
|---|---|
| Pantallas | 51 (25 de usuario y 26 del personal) |
| Tablas de la base de datos | 29 |
| Operaciones del servidor | 72, con permisos revisados en el servidor |
| Idiomas | Español, inglés y portugués en la app de usuarios, incluidas ayudas, preguntas frecuentes y textos legales. Las pantallas del equipo están en español |
| Puesta en marcha | App en GitHub Pages; servidor Node.js y PostgreSQL en el notebook Acer Nitro 5, publicado con Tailscale Funnel |
| Pruebas automáticas | 19 programas de QA más las pruebas del núcleo |
| Documentos | Informe final, manual de uso con preguntas frecuentes, diez trípticos (cinco cargos, en blanco y negro y a color), preguntas frecuentes en tres idiomas, informe de QA, política de privacidad, términos y condiciones, auditoría de terceros, registro de versiones y esta bitácora |
| Identidad | Keybot v3, mascota 3D de KeyPoint Systems, con poses por cargo y lámina de personaje |

## 2. Equipo y roles

| Integrante | Rol en el proyecto |
|---|---|
| Roderick Grez | Desarrollo de la aplicación; creación de Keybot; diseño junto con Cesar y Constanza |
| Diego Donoso | Logística; presentaciones y propuestas |
| Cesar Aravena | Control de calidad (QA) y mediación con el Hub; diseño; presentaciones |
| Constanza Martinez | Área de negocios, equipo y toma de requerimientos; diseño |
| Maite Martinez | Apoyo en varias áreas; presentaciones y propuestas |

Las decisiones se tomaron en conjunto. El desarrollo se hizo en sesiones de trabajo con un asistente de programación basado en inteligencia artificial (Claude, de Anthropic), dirigido por Roderick Grez, quien probó cada versión, la publicó en GitHub y la instaló en el servidor. El pie de la app lo declara: «Diseñada por KeyPoint Systems con herramientas de IA».

## 3. Forma de trabajo

Cada versión siguió el mismo ciclo:

1. **Solicitud**: lista de mejoras, normalmente a partir de las pruebas y de los comentarios de usuarios, docentes y otros equipos.
2. **Aclaración**: antes de construir, preguntas sobre los puntos ambiguos (por ejemplo, qué significa «borrar datos» o qué pasa si alguien no pasa por recepción).
3. **Desarrollo** sobre una copia del repositorio.
4. **Verificación** automática: pruebas del núcleo, pruebas en el navegador (modo demostración y servidor real con PostgreSQL), actualización de una base de la versión anterior y revisión de accesibilidad (WCAG 2 A/AA, en modo claro y oscuro).
5. **Entrega** en un archivo comprimido, sin claves ni datos privados, con los pasos para actualizar.
6. **Puesta en marcha**: Roderick sube los cambios a GitHub y reinicia el servidor del Acer; la base se actualiza sola al iniciar.

## 4. Línea de tiempo

| Etapa | Fecha | Versión | Hito |
|---|---|---|---|
| Levantamiento e informe | octubre 2026 | 0.1 | Informe Capstone completado |
| Mockup | octubre 2026 | 0.2 | Interfaz en modo oscuro y luego claro |
| Primer front end | octubre 2026 | 0.3 | Pantallas de usuario y administración |
| Preguntas a la administración | oct.–nov. 2026 | — | Respuestas del Hub y formulario actual de inscripción |
| Entrega completa | noviembre 2026 | 1.0.0 | App, base de datos, servidor, manual, trípticos e informe ampliado |
| Cerrar sesión | noviembre 2026 | 1.0.1 | Ajuste de perfil |
| Puesta en marcha real | noviembre 2026 | 2.0.0 | GitHub Pages + Acer Nitro 5 + Tailscale Funnel |
| Primeras pruebas | noviembre 2026 | 2.1.1 | Arreglos de uso en teléfono |
| Seguridad y encargados | 19 nov. | 2.2.0 | Cifrado, encargados por laboratorio |
| Borrado, espacios, agenda | 19 nov. | 2.3.0 / 2.3.1 | Derecho de supresión, pisos, agenda por lote |
| Ayuda y banners | 19 nov. | 2.4.0 | Ayuda por pantalla, preguntas frecuentes |
| Reserva en dos pasos | 20 nov. | 2.5.0 | QR de espacios, pasantía, sesión por dispositivo |
| Término con recepción | 20 nov. | 2.5.1 | Ajuste de «Terminar», versión única, trípticos B/N |
| Material para video comercial | 21 nov. | — | Tomas reales de la app, gráficos y maqueta de 56 s |
| Idiomas, manual y QA | 22 nov. | 2.6.0 | Ayudas en inglés y portugués, manual actualizado, informe de QA |
| Cuentas, datos y certificaciones | 22 nov. | 2.7.0 | Eliminar y restablecer cuenta, pedir eliminación de datos, periodo de certificaciones |
| Formulario de registro configurable | 23 nov. | 2.8.0 | Campos del perfil configurables y preguntas agregadas con su análisis |
| Keybot: lámina, modelo GPT y revisión | hasta el 23 nov. | — | Decisión de reconstruir el modelo desde cero |
| Keybot: K-Point v2 y Keybot v3 | 24 nov. | — | Modelo propio en Blender y versión optimizada |
| Videos comerciales con Keybot | 24 nov. | — | 21 planos animados, guiones, música, QR y cierres |
| Textos legales, accesibilidad y correos | 24 nov. | 2.9.0 | Política, términos, baja de avisos, teclado, texto alternativo |
| Rendimiento con el servidor | 24 nov. | 2.9.1 | Sincronización por cambios |
| Diagnóstico de la lentitud | 24 nov. | 2.9.2 | Medición de la conexión en Reglas |
| Carga pantalla por pantalla (evaluada) | 25 nov. | — | Descartada: con latencia alta, más viajes empeoran la espera |
| Carga rápida | 26 nov. | 2.9.3 | Imágenes aparte, ingreso inmediato, historial por detrás |
| Videos de stand y pitch | 28 nov. | — | Dos videos de 90 s con espacio para Keybot; Keybot en el pitch |
| Posicionamiento en buscadores | 28 nov. | 2.9.4 | Contenido para buscadores, mapa del sitio, carga inicial más liviana |
| Poses por cargo y documentación final | 30 nov. | 2.9.4 | Informe final, manual con preguntas frecuentes, trípticos B/N y color, esta bitácora |
| Base de datos más resistente | 30 nov. | 2.9.5 | Pool de conexiones con tiempos máximos, sin caídas al reiniciar PostgreSQL |
| Demostración sin servidor | 2 dic. | 2.9.6 | «Probar la demostración» en el aviso de servidor no disponible |

## 5. Detalle por etapa

### 5.1 Levantamiento de requerimientos e informe (versión 0.1)

**Solicitud.** A partir de las notas de la visita al Hub: corregir y completar el informe Capstone y plantear todas las preguntas necesarias sobre objetivo, alcance, reglas e infraestructura.

**Lo que se definió:**

- La web app con códigos QR es la solución principal; el tótem y la app móvil quedan como alternativas consideradas y descartadas.
- Piloto real con entre 1.000 y 5.000 usuarios, funcionamiento permanente y análisis de datos para la administración.
- Prioridades del prototipo: registro de usuarios, QR, reservas de salas y equipos gaming por hora, laboratorios con archivo adjunto y, más adelante, validación del RUT con una API externa.
- Laboratorios: horas mensuales definidas por la administración, reserva automática si la persona está certificada y tiene saldo, revisión del archivo por el encargado y fichas técnicas configurables de cada máquina.
- Penalización por inasistencia o cancelación tardía configurable por tipo de laboratorio; bloques de reserva configurables; certificaciones agendadas en el mismo sistema.
- Registro asistido en el mesón para personas mayores o sin celular; escaneo con celular, cámara o lector USB.
- Hospedaje a cargo del Hub, con cifrado y seguridad de los datos; importación de históricos de Power BI y Google Forms.
- Redacción natural, a nivel de estudiantes de último año de ingeniería.

**Segunda ronda.** Cuota mensual tentativa de 48 horas por laboratorio; el QR lleva solo el ID del perfil, por ser más simple y seguro; los cambios al informe quedan para la entrega siguiente.

**Entregable.** Informe Capstone completado y reescrito con coherencia entre secciones.

### 5.2 Mockup de la interfaz (versión 0.2)

**Solicitud.** Una interfaz elegante y tecnológica que transmita juventud, innovación, creatividad, calidez, seguridad y solidez; sin colores demasiado vivos ni pastel; adaptable a teléfono y computador, con arquitectura por capas.

**Resultado.** Mockup en modo oscuro; luego se pidió conservarlo y agregar el modo claro, con tema según el dispositivo por defecto.

### 5.3 Primer front end (versión 0.3)

**Solicitud.** Construir el front end listo para conectar la base de datos, con las pantallas de usuario (ingreso, inicio con banners, QR y ocupación, reserva de PC gaming en grilla tipo cine 3×2, laboratorios con estimación y saldo, certificaciones, reservas activas, historial, horas, perfil y configuración) y de administración (panel con mapa de calor, reservas actuales, detalle de uso, próximas reservas, lector QR, revisión de archivos, solicitudes, espacios, agenda, apariencia, datos e historial de usuarios).

**Ampliaciones pedidas al revisar la lista:**

- Reserva de sala de reuniones con asistentes y registro de usuario nuevo.
- Fichas técnicas de máquinas configurables, con valores promedio mientras el Hub entrega los datos.
- «CNC» corregido a cortadora láser (certificación los martes a las 12:00).
- Para administración: registro de usuarios, entrada y salida asistida, gestión de certificaciones con lista de verificación, registro de empleados (solo administración) e importación de históricos.
- Dos apps en una: usuarios y personal, con acceso por credenciales combinables (un encargado puede ser también administrador y analista).
- Bloques de 50 minutos combinables, con 10 minutos entre bloques; reserva mínima de 50 minutos y máxima de 12 horas; tolerancia de 15 minutos.
- Horario: lunes a jueves de 8:30 a 18:00 y viernes de 8:30 a 17:00, configurable.
- Ocupación por zona según reservas con asistencia; observaciones de los encargados sobre los trabajos; reservas asistidas en recepción.
- Material de marca: el logo «HUB Providencia, vida buena».

### 5.4 Preguntas a la administración del Hub

**Solicitud.** Reunir todas las preguntas pendientes sobre infraestructura, espacios, perfiles y objetivos para asegurar una implementación pronta.

**Resultado.** Cuestionario para el Hub. Sus respuestas y el formulario de inscripción que usaban (Google Forms) se incorporaron a la entrega siguiente.

### 5.5 Primera entrega completa (versión 1.0.0)

**Solicitud.** Entrega completa para publicar en GitHub: informe ampliado, manual de uso, un tríptico por cargo, base de datos completa, app web de usuarios y versión de escritorio para recepción; diseño profesional inspirado en los sitios de Apple.

**Decisiones de esa ronda:**

- Fecha adelantada: debía quedar lista para las primeras pruebas del piloto a la semana siguiente.
- La demostración corre en el notebook Acer Nitro 5 (Ryzen 7, 16 GB) y en GitHub Pages, con datos de ejemplo.
- Quien no tenga cuenta de Google entra con contraseña y confirma su correo con un código.
- App instalable desde Chrome o Edge para recepción (Windows 11).
- Saldo de horas por laboratorio; se guarda la fecha de nacimiento.
- Idiomas: español, inglés y portugués (criollo haitiano pospuesto por falta de revisión).
- Acento verde azulado del logo, colores configurables por elemento para tema claro y oscuro, con fondo en degradado.

**Entregables.** Aplicación (usuarios y personal), modo demostración con 160 personas de ejemplo, servidor Node.js, base PostgreSQL, informe ampliado, manual, cinco trípticos y una guía de instalación.

**Versión 1.0.1.** Botón para cerrar sesión en el perfil del usuario y del personal.

### 5.6 Puesta en marcha real (versión 2.0.0)

**Solicitud.** Conectar la base de datos para la primera prueba: la base en el Acer Nitro 5 de la casa de Roderick y la app publicada aparte, con pasos para alguien con conocimientos básicos.

**Solución.** App en GitHub Pages que se conecta al servidor del Acer a través de Tailscale Funnel (dirección pública con HTTPS); `config.web.js` indica la dirección del servidor.

**Problemas y soluciones:**

| Problema | Causa | Solución |
|---|---|---|
| GitHub Actions no publicaba la página | Pages no estaba activado con Actions | Activarlo y volver a ejecutar |
| `init-db` fallaba con la contraseña | No leía `.env` en Windows | Lectura de `.env` y rutas compatibles con Windows |
| «Funnel is not enabled» | Faltaban permisos en Tailscale | Activar MagicDNS, HTTPS y Funnel |
| GitHub mostraba la demo y no el sistema real | Formato de `config.web.js` | La app acepta ambos formatos |
| Lentitud | Datos completos en cada consulta | Compresión y envío solo de lo que cambió |

### 5.7 Primeras pruebas de uso (versión 2.1.1)

- [x] Botón X en los banners y cierre con el botón «atrás» del teléfono.
- [x] Mostrar que el archivo del laboratorio ya se subió.
- [x] Confirmar contraseña al cambiarla.
- [x] Rueda de colores completa para el tema.
- [x] Fecha de nacimiento editable desde el teléfono.
- [x] El teclado ya no salta a letras al escribir el RUT.

### 5.8 Optimización, seguridad y encargados (versión 2.2.0)

Mejoras sugeridas por docentes y otros equipos tras ver la demo:

- [x] Seguridad de la base: consultas parametrizadas contra inyección y cifrado de RUT, correo y teléfono.
- [x] Seguridad de la página según estándares actuales (CSP, cabeceras, límites de intentos).
- [x] Encargado de laboratorio asociado a uno o más laboratorios; solo ve los datos de los suyos.
- [x] Lista de laboratorios con confirmación al dar la credencial de encargado.
- [x] Quien entra sin reserva queda registrado en el cowork (zona por defecto, editable).
- [x] Duración y registro correcto de los códigos del correo.

### 5.9 Datos, espacios y agenda (versiones 2.3.0 y 2.3.1)

- [x] Borrar el historial de una persona, su perfil o ambos, con la contraseña de administración y una confirmación.
- [x] Edad permitida de 4 a 95 años y formato del RUT explicado al crear un usuario.
- [x] Plano: al vincular un espacio se completan solos nombre, tipo y aforo; agregar y eliminar pisos.
- [x] Eliminar espacios con confirmación; un laboratorio que exige certificación la crea sola.
- [x] Certificaciones inscritas en Mis reservas y en «Tu próxima reserva»; una sesión llena no se puede elegir.
- [x] Agenda: guardar cambios, lista «Horas bloqueadas:» y confirmación.

**Decisiones:** «borrar datos» elimina el historial y conserva la cuenta; «borrar perfil» elimina la cuenta y deja el historial anónimo para las estadísticas; «ambos» elimina todo. Un espacio con historial se desactiva y sus reservas futuras se cancelan con aviso. **Versión 2.3.1:** el servidor explica cómo cerrar la ventana anterior cuando aparece «EADDRINUSE: address already in use :::8080».

### 5.10 Ayuda y banners (versión 2.4.0)

- [x] Botón de ayuda según la pantalla, con recorridos guiados breves.
- [x] Preguntas frecuentes para usuarios y para el personal, con documento descargable.
- [x] Banners que avanzan solos cada 5 segundos y se detienen cuando la persona los desliza.
- [x] Orden manual de eventos y botón «Ordenar por fecha»; eventos terminados en amarillo.
- [x] Cupos de espacios, eventos y laboratorios nunca negativos.

### 5.11 Reserva en dos pasos (versión 2.5.0)

- [x] «Entrar en oficina de pasantía» y «Terminar» bajo el QR.
- [x] Confirmación de reserva en dos pasos con un QR generado para cada espacio.
- [x] Recepción: «Buscar reserva actual» con opciones de iniciar y terminar.
- [x] Buscador de personas certificadas, diploma en PDF y variables ocultables en los gráficos.
- [x] Mantener la sesión abierta en un dispositivo, con aviso en el perfil.

**Decisiones:** la pasantía la asigna la administración; «Terminar» exige pasar por recepción dentro de 5 minutos; la sesión mantenida dura hasta cerrar sesión en ese dispositivo o cambiar la contraseña.

### 5.12 Término confirmado por recepción (versión 2.5.1)

- [x] Si la persona toca «Terminar» y no pasa por recepción, la reserva sigue en curso y se le avisa que expiró el plazo.
- [x] Si registra su salida del Hub sin haber terminado, su tiempo en el laboratorio termina en ese momento.
- [x] Versionado semántico único (ver anexo) y registro de versiones.
- [x] Trípticos por cargo pensados para impresión láser en blanco y negro.

### 5.13 Material para el video comercial (21 de noviembre)

Kit con grabaciones reales de la app en modo demostración (cinco tomas de teléfono y cinco de computador), las mismas tomas dentro de un marco de teléfono o ventana sobre el fondo de la marca, gráficos (intro, cierre con el QR de la app, títulos), una maqueta de 56 segundos y la locución sugerida con tiempos. Este material se usó después en los videos comerciales con Keybot (sección 6).

### 5.14 Idiomas, manual y QA (versión 2.6.0, 22 de noviembre)

- [x] Guías de cada pantalla, recorrido guiado y preguntas frecuentes de la app de usuarios en inglés y portugués.
- [x] Notificaciones y mensajes del servidor traducidos al mostrarse.
- [x] Preguntas frecuentes impresas en inglés y portugués.
- [x] Manual de uso actualizado, con un capítulo sobre la reserva en dos pasos.
- [x] Pruebas de QA por área. Resultado en `docs/informe-qa.pdf`.

**Defectos encontrados por QA y corregidos:** contraste de la etiqueta DEMO, dos desbordes horizontales, bloqueo de cuentas que un tercero podía provocar con 8 intentos fallidos, textos sin traducir y un botón de la ayuda que se partía en inglés.

### 5.15 Cuentas, datos y certificaciones (versión 2.7.0, 22 de noviembre)

- [x] Eliminar mi cuenta y restablecerla con el mismo RUT (código al correo anterior o recepción con el carnet).
- [x] Pedir la eliminación de mis datos, con aprobación de administración y correo automático.
- [x] Periodo de las certificaciones, lugar de las sesiones y bloqueo con cancelación avisada de las reservas que chocan.
- [x] Corregido: las listas, campos y casillas de las ventanas volvían a su valor inicial al redibujarse.

### 5.16 Formulario de registro configurable (versión 2.8.0, 23 de noviembre)

**Diseño.** La definición del formulario vive en la configuración (`reg_form`) y las respuestas en una columna nueva del perfil (`users.extra`), cifrada como el RUT y el correo. Un módulo común (`src/core/form.js`) valida las respuestas, calcula los campos que faltan y arma el análisis; lo usan igual el navegador y el servidor. Documento, nombre, correo, fecha de nacimiento, contraseña y declaraciones quedaron fijos.

- [x] Etapa 1: mostrar u ocultar celular, comuna, actividad, ocupación, género y movilidad reducida; marcarlos obligatorios; editar, ordenar y traducir las opciones.
- [x] Etapa 2: preguntas de una opción, varias opciones, sí o no, número, fecha, texto, teléfono y correo; archivar y restaurar sin perder respuestas.
- [x] Análisis en Datos por pregunta y «Completa tu perfil» al entrar cuando falta un dato obligatorio.

### 5.17 Textos legales, accesibilidad y correos (versión 2.9.0, 24 de noviembre)

**Solicitud.** Política de privacidad, términos y condiciones, banner de cookies si es necesario, enlace de baja en los correos, navegación con teclado, casilla sin marcar para aceptar los términos, versión y crédito en el pie, texto alternativo en los banners, auditoría de SDK, analítica y rastreo, y datos de contacto del Hub configurables.

**Decisiones.**

- Los textos legales se generan desde un módulo común (`src/core/legal.js`) con el contacto configurado y las preguntas que realmente pide el formulario, en los tres idiomas. Se revisó el marco vigente: la Ley 19.628 rige hoy y la Ley 21.719 entra en vigencia el 15 de octubre de 2027, tras el aplazamiento de la Ley 21.855. Quedan como borrador para la Municipalidad.
- **No se agregó banner de cookies**: la auditoría mostró que la app no usa cookies, analítica ni rastreo. El único tercero que podía poner cookies era Google, que ahora se carga solo al tocar «Continuar con Google».
- La baja de los correos separa **avisos** (se pueden desactivar) de **correos de cuenta** (códigos, verificación, eliminación de datos, autorización de menores), que se envían siempre. El enlace va firmado con HMAC-SHA-256.

**Correcciones encontradas en el camino:** el título que recibía el foco al cambiar de pantalla lo perdía con el segundo dibujado, y en la demo el enlace de baja abierto desde una ventana volvía a la pantalla anterior.

### 5.18 Rendimiento con el servidor (versión 2.9.1, 24 de noviembre)

**Diagnóstico (medido).** El servidor respondía en 25 a 50 ms; la demora estaba en lo que viajaba. Cada acción devolvía todos los datos visibles para la sesión (1,1 MB para el equipo) y guardar Reglas hacía unas 20 llamadas seguidas. Con un teléfono y una red lenta simulados, guardar Reglas tardaba 12,6 s.

**Decisiones.** El servidor recuerda las últimas tres vistas enviadas a cada sesión y responde solo la diferencia; si no reconoce la vista del navegador, manda todo. `config.setMany` guarda varias claves en una operación (todo o nada).

**Resultado.** Guardar Reglas: 12,6 s → 0,3 s. Escanear en recepción: 0,9 s → 0,25 s. Respuesta típica: 1,1 MB → 1 a 2 KB.

### 5.19 Diagnóstico de la lentitud (versión 2.9.2, 24 de noviembre)

**Solicitud.** Cada respuesta tardaba 4 a 5 s, contra 0,5 a 1 s con la 2.8.0.

**Diagnóstico.** Se montaron la 2.8.0 y la 2.9.1 lado a lado con la misma base: el servidor de la 2.9.1 responde igual o más rápido (4 a 8 ms por acción). La diferencia estaba en el camino entre el dispositivo y el servidor, que no se podía medir desde el entorno de desarrollo.

**Decisiones.** Medir en el lugar real: diagnóstico de conexión en Reglas, cabecera `Server-Timing` y registro de pedidos lentos en la ventana del servidor. Compresión brotli. No se guardan datos personales en el dispositivo para acelerar el ingreso.

### 5.20 Carga rápida (versión 2.9.3, 26 de noviembre)

**Medición en el Hub.** La ida y vuelta al servidor medía 355 ms por Tailscale, y la pantalla de ingreso tardaba unos 4 s.

**Hallazgo.** La causa estaba en las imágenes: fotos, banners, anuncios y diplomas viajaban dentro de los datos, incluso en la vista pública del ingreso. Los datos de ejemplo no tenían imágenes, por eso las mediciones anteriores no lo mostraron.

**Decisiones.** Las imágenes se sirven aparte, con una dirección firmada por contenido y caché permanente del navegador. La pantalla de ingreso usa la vista pública guardada en el dispositivo. El equipo recibe primero los dos últimos días y luego el historial. La consulta pantalla por pantalla, evaluada el 25 de noviembre, se descartó.

**Resultado.** Pantalla de ingreso: 131 KB → 5 KB. Equipo al entrar: 228 KB → 26 KB, con el historial por detrás.

### 5.21 Posicionamiento en buscadores (versión 2.9.4, 28 de noviembre)

**Punto de partida (medido).** La página era un contenedor vacío que llenaba la app; si el servidor estaba apagado, un buscador encontraba «El sistema no está disponible». No había tarjetas para compartir, datos estructurados ni mapa del sitio, y el primer contenido visible tardaba 4,5 s.

**Decisiones.** El contenido para buscadores es el mismo que sirve a quien llega desde un QR: qué ofrece el Hub y cómo registrarse, sin palabras clave ocultas. La lectura de QR con cámara se separó de la carga inicial. El mapa del sitio se entrega por Search Console.

**Resultado (Lighthouse, teléfono).** Rendimiento 68 → 82; primer contenido visible 4,5 s → 1,1 s; peso 754 KB → 633 KB; SEO 100, accesibilidad 100 y buenas prácticas 96.

### 5.22 Videos de stand (28 de noviembre)

**Solicitud.** Dos videos nuevos de un minuto y medio para los stands: uno para usuarios y otro para el personal del Hub, con grabaciones de la app, subtítulos, el eslogan «Entregando soluciones, no funciones.» y un 30 % de la pantalla libre para animar a Keybot encima. Los diálogos se aprobaron antes de grabar.

**Cómo se hicieron.** La app de demostración se grabó cuadro a cuadro a 30 cuadros por segundo con un navegador controlado por programa, con la fecha fija en un martes (1 de diciembre de 2026, 11:40) para que el Hub apareciera abierto y con datos realistas. Cada escena alterna el lado libre para Keybot y la app se desliza al cambiar de lado.

!!fila{w=3.1} img/keybot/video-usuarios.jpg|Video para usuarios: «Tu QR es tu llave». ;; img/keybot/video-equipo.jpg|Video para el personal: revisión de archivos.

**Entrega.** Cuatro videos (cada uno con y sin subtítulos), los subtítulos en `.srt` y una pauta por video que indica, segundo a segundo, de qué lado va Keybot y qué dice.

**Problemas resueltos:** un RUT de ejemplo inválido, el límite de 3 reservas de la usuaria de prueba, textos que cruzaban el dispositivo al cambiar de lado, toques que no seguían al elemento en movimiento, el título del cierre que se salía del cuadro y un sábado que mostraba «Hub cerrado» (por eso la fecha fija en martes).

### 5.23 Documentación final (30 de noviembre)

Informe final del proyecto, manual de uso con preguntas frecuentes, esta bitácora y diez trípticos: cinco cargos en una versión para impresora láser en blanco y negro y otra a color con los colores de KeyPoint Systems y Keybot. Todos en Word y PDF, generados desde el repositorio (`tools/docs/docx/`).

### 5.24 Base de datos más resistente (versión 2.9.5, 30 de noviembre)

**Pregunta.** Si el sistema tenía un pool de conexiones que se liberaran al terminar cada pedido, para no saturar la base con más de 50 usuarios en paralelo.

**Lo que había (revisado en el código).** Sí: el pool de `pg`, con hasta 5 conexiones que se toman para cada guardado y se devuelven al terminar. Además, las lecturas salen de la memoria del servidor y los guardados van en fila, uno por transacción, para que dos personas no tomen el mismo horario. En la práctica se usa una sola conexión.

**Prueba de carga (medida).** Con 50, 100, 150 y 300 sesiones que leían y guardaban a la vez, más escaneos de recepción en paralelo: 0 errores y una o dos conexiones abiertas en PostgreSQL (el pool permite 5). El límite está en la fila de guardados (unos 80 por segundo), muy por encima de un día del Hub.

**Problemas encontrados.**

| Problema | Consecuencia | Solución |
|---|---|---|
| El pool no tenía manejador de errores | Si PostgreSQL se reiniciaba con el servidor encendido, Node se detenía (comprobado con la 2.9.4) | `pool.on('error')`: la conexión rota se descarta y el siguiente guardado abre otra |
| Sin tiempo máximo de conexión ni de consulta | Con la base caída, los pedidos podían quedarse esperando y trabar la fila de guardados | 10 s para conectar y 15 s por consulta, configurables; respuesta 503 con mensaje claro |
| La memoria se confirmaba antes de guardar en la base | Si el guardado fallaba, el servidor mostraba un cambio que no estaba en la base y desaparecía al reiniciar | Se guarda primero en la base; si falla, la memoria vuelve atrás |

**Resultado.** Prueba nueva `base-de-datos.mjs`: 10 de 10 (reinicio y apagado de PostgreSQL con el servidor encendido). Recepción guarda el escaneo como sin conexión si la base no responde.

### 5.25 Demostración cuando el servidor no responde (versión 2.9.6, 2 de diciembre)

**Solicitud.** Con el servidor apagado, la página de GitHub mostraba «El sistema no está disponible» en vez de la demostración, y se preguntó si había que pagar Tailscale Funnel para verla.

**Diagnóstico.** No hacía falta pagar: Funnel está en todos los planes de Tailscale. La página muestra la demostración o el sistema real según `config.web.js`, y desde la 2.9.4 no cambia sola a la demostración, para que nadie reserve con datos de ejemplo creyendo que es real.

**Decisiones.** La demostración se ofrece con un botón y no de forma automática. Vale solo para esa pestaña y siempre lleva una barra que lo recuerda, con la opción de volver. No se ofrece en la app de recepción. Al probarlo apareció un riesgo: la fila de escaneos sin conexión de recepción era la misma para la demostración y para el sistema real, así que se separó.

**Resultado.** Prueba nueva `demo-sin-servidor.cjs`: 18 de 18. Accesibilidad (104 revisiones) y buscadores (12) sin cambios.

## 6. Keybot, la mascota de KeyPoint Systems

Keybot es el robot mascota de KeyPoint Systems y la cara visible de Keypoint Hub Providencia. Se creó para explicar la app de forma cercana en videos, stands, presentaciones y material impreso, sin depender de texto largo. Empezó como «K-Point Assistant» y hoy se llama Keybot.

![Evolución de Keybot, de la lámina conceptual al personaje de producción.](img/keybot/evolucion.jpg){w=6.5}

### 6.1 Etapas

| Etapa | Fecha | Resultado |
|---|---|---|
| 0 · Lámina conceptual | antes del 23 nov. | Identidad: robot de proporciones chibi, visor oscuro con la cara, orejeras con anillo de luz, aro orbital turquesa y logo en el pecho. Vistas, 20 expresiones, poses y paleta |
| 1 · Modelo 3D con GPT | antes del 23 nov. | Primer modelo para ver al personaje en 3D. Se alejaba de la lámina: torso de caja, cabeza rígida. El 23 de noviembre se decidió reconstruirlo |
| 2 · K-Point v2 en Blender | 24 nov. | Modelo propio generado con un script de Python: torso en forma de escudo con el logo, visor emisivo, esqueleto de 11 huesos y 20 expresiones |
| 3 · Keybot v3 | 24 nov. | Versión optimizada tipo videojuego para renderizar y animar en un notebook |
| Poses por cargo | 30 nov. | PNG transparentes para informes y trípticos, lámina de personaje v3 |

Todo el modelo, las texturas, las animaciones y los renders se generan con scripts de Python para Blender, de modo que cada versión se puede reconstruir y ajustar sin modelar a mano.

### 6.2 Decisiones de Keybot v3

- **Texturas horneadas con líneas de capa de una impresión 3D FDM:** Keybot se ve como una pieza impresa en el laboratorio del Hub.
- **Brillo** en visor, orejeras, muñecas y aro, con un control único de intensidad.
- **Aro en forma de C**, abierto por delante para no tapar el logo, inclinado 12° y elevable para animaciones.
- **Atlas de 20 caras** en una sola textura: la expresión se cambia con un número, así que se puede animar cuadro a cuadro.
- **Geometría liviana** (unos 38.000 triángulos) y render con Eevee: minutos en vez de horas.

![Hoja de personaje de Keybot v3: vistas, paleta, poses por cargo y expresiones.](img/keybot/hoja-v3.jpg){w=6.5}

### 6.3 Ficha técnica

| Aspecto | Detalle |
|---|---|
| Software | Blender 5.3, modelo generado con scripts de Python |
| Geometría | 19.873 caras (unos 38.000 triángulos) |
| Esqueleto | 11 huesos: raíz, torso, cuello, cabeza, aro, brazos, antebrazos y manos |
| Texturas | Mapas horneados (color, rugosidad y relieve) con líneas de capa de impresión FDM |
| Caras | Atlas de 5 × 4 con 20 expresiones, elegidas con la propiedad `expression` |
| Aro orbital | Forma de C abierta al frente, inclinación de 12° y elevación animable (`ring_lift`) |
| Render | Eevee; poses para impresión a más de 2.000 px de alto con fondo transparente |
| Paleta | Blanco de carcasa, azul marino de articulaciones y piernas, turquesa y cian para el brillo, azul del logo |

### 6.4 Usos en el proyecto

- **Videos comerciales** (90 a 120 s, 24 de noviembre): uno para usuarios y otro para el personal, con 21 planos animados, fondos con fotos del Hub, música, QR y tarjetas de cierre (saludo para usuarios, pulgar arriba para el personal).
- **Videos de stand** (90 s, en bucle y sin audio, 28 de noviembre): Keybot entra y sale sobre las grabaciones de la app, con globos de diálogo sincronizados con los subtítulos (sección 5.22).
- **Pitch** ante la universidad y el Hub: abre la presentación saludando y la cierra invitando al stand.
- **Trípticos a color:** una pose por cargo en la portada.
- **Informe final y esta bitácora.**

!!fila{w=1.15} img/keybot/usuario.png|Usuario ;; img/keybot/recepcion-izq.png|Recepción ;; img/keybot/encargado.png|Encargado ;; img/keybot/analista.png|Analista ;; img/keybot/admin-pulgar.png|Administración

### 6.5 Problemas y soluciones

| Problema | Solución |
|---|---|
| La cara no cambiaba de expresión en los renders de Eevee | La expresión se lee desde una propiedad del objeto con un nodo Attribute en vez de un driver |
| Keybot quedaba demasiado grande sobre las grabaciones de la app | Encuadres predefinidos (plano medio, 3/4 y cuerpo completo) con zonas libres para la app |
| Al cambiar de lado aparecía en medio de la pantalla | Sale de cuadro, espera y vuelve a entrar con saltos instantáneos fuera de cámara |
| El pulgar arriba no se entendía a tamaño de video | Se rediseñó la pose de la mano |
| Los videos de la app salían en negro dentro de Blender | Rutas absolutas al crear las pistas de video y luego conversión a rutas relativas |
| El archivo STL de la pieza del laboratorio estaba vacío | Para la pose del encargado se generó un engranaje como pieza impresa |
| El texto de la tablet del analista se veía al revés | Se giró la imagen de la pantalla 180° antes del render final |

## 7. Evolución técnica

| Aspecto | Primera entrega (1.0.0) | Versión 2.9.4 |
|---|---|---|
| Datos | Demostración en el navegador | PostgreSQL en el servidor; la demostración se mantiene |
| Lógica | Núcleo compartido entre navegador y servidor | El mismo núcleo, con permisos revisados en el servidor y vistas filtradas por rol |
| Datos personales | Texto plano | RUT, correo, teléfono y respuestas del formulario cifrados (AES-256-GCM) |
| Registro | Formulario fijo | Campos configurables y preguntas agregadas con su análisis en Datos |
| Sesiones | 12 horas, sin cierre remoto | Por dispositivo, revocables; se invalidan al cambiar la contraseña |
| Asistencia | Al entrar al Hub | En dos pasos: entrada en recepción y QR del espacio; término confirmado por recepción |
| Rendimiento | Todos los datos en cada respuesta | Solo los cambios; imágenes aparte con caché; ingreso sin esperar al servidor |
| Ayuda | Manual y trípticos | Ayuda por pantalla, recorridos y preguntas frecuentes integradas, en tres idiomas |
| Accesibilidad | Sin revisión formal | WCAG 2 A/AA revisado en todas las pantallas, claro y oscuro; navegación completa con teclado |
| Privacidad | Sin textos legales | Política y términos versionados, aceptación registrada, baja de avisos, sin cookies ni rastreo |
| Buscadores | Página vacía hasta cargar la app | Contenido legible sin JavaScript, datos estructurados y mapa del sitio |
| Identidad | Logo del Hub | KeyPoint Systems y Keybot, con videos, pitch y trípticos a color |

La base de datos pasó por varias versiones sin perder datos: al iniciar, el servidor crea las tablas y columnas nuevas, cifra lo que estaba sin cifrar y traslada los datos al nuevo formato.

## 8. Verificación

- **Núcleo:** pruebas automáticas de reglas, reservas, reserva en dos pasos, plazo de recepción, pasantía, borrado de datos, eventos, cupos y permisos (`npm test`).
- **Navegador:** recorridos automáticos con Playwright en modo demostración y contra el servidor real con PostgreSQL, en computador y teléfono.
- **Actualización:** cada versión se probó sobre una base de la versión anterior.
- **Seguridad:** inyección SQL sin efecto, archivos no permitidos rechazados, bloqueo tras intentos fallidos, sesiones revocadas.
- **Accesibilidad:** axe-core sin infracciones en 104 revisiones (pantallas en tema claro y oscuro).
- **Versiones 2.6.0 a 2.9.0:** detalle por versión en `docs/informe-qa.pdf`.
- **Versiones 2.9.1 a 2.9.4:** sincronización (41 verificaciones), carga inicial con el servidor (15), carga con red lenta simulada (13) y buscadores (12), más la repetición de las anteriores. Todas correctas.
- **Versión 2.9.5:** reinicio y apagado de PostgreSQL con el servidor encendido (10 verificaciones) y carga de 50 a 300 sesiones simultáneas, sin errores.
- **Versión 2.9.6:** demostración desde el aviso de servidor no disponible (18 verificaciones).
- **Pendiente de verificación en terreno:** la instalación de cada versión en el Acer la hace Roderick; las pruebas con personas usuarias del Hub siguen pendientes. El render con un clic de Keybot no se ha probado en el notebook donde se renderizará (Windows, Radeon RX 560X) y Keybot aún no se ha visto en una impresión real.

## 9. Pendientes y recomendaciones

1. Hacer en el Hub las pruebas que quedaron fuera del QA automático: Safari y Firefox, cámara y lector reales, correo real y producción.
2. Validación del RUT con una API externa (definida desde el inicio como etapa futura).
3. Doble factor para las cuentas de administración.
4. Respaldos cifrados fuera del equipo (la base y el archivo `.data-key` juntos).
5. Prueba con personas que usan lectores de pantalla y revisión de seguridad externa antes del uso definitivo.
6. Que la Municipalidad revise la Política de privacidad y los Términos, y reemplazar el teléfono de ejemplo del contacto por el real.
7. Revisar con el Hub qué preguntas agregar al formulario antes de abrir el registro masivo.
8. Verificar el sitio en Google Search Console, enviar el mapa del sitio y enlazar la app desde el sitio y las redes del Hub.
9. Imprimir una prueba de los trípticos a color antes del tiraje, para revisar cómo se ve Keybot en papel.
10. Etiquetar las versiones en Git (`git tag v2.9.4`) al subir cada entrega.

## Anexo · Equivalencia de versiones

| Nombre usado en la conversación o en GitHub | Versión correcta |
|---|---|
| Informe, mockup y primer front end | 0.1 · 0.2 · 0.3 |
| Primera entrega completa | 1.0.0 |
| Cerrar sesión | 1.0.1 |
| Servidor real en el Acer (GitHub Pages + Tailscale) | 2.0.0 |
| Commit «actualización v2.1.1» | 2.1.1 |
| Commit «v2.2» (llamada «v1.1» en la conversación) | 2.2.0 |
| «v1.2» | 2.3.0 |
| Arreglo del puerto en uso | 2.3.1 |
| «v1.3» | 2.4.0 |
| «v1.4» | 2.5.0 |
| Término con recepción, bitácora y trípticos | 2.5.1 |
| Idiomas, manual y QA | 2.6.0 |
| Cuentas, datos y certificaciones | 2.7.0 |
| Formulario de registro configurable | 2.8.0 |
| Textos legales, accesibilidad y correos | 2.9.0 |
| Rendimiento con el servidor | 2.9.1 |
| Diagnóstico de la lentitud | 2.9.2 |
| Carga rápida | 2.9.3 |
| Posicionamiento en buscadores y documentación final | 2.9.4 |
| Base de datos más resistente | 2.9.5 |
| Demostración cuando el servidor no responde | 2.9.6 |
