[[INDICE]]

## Resumen

El Hub Providencia es un espacio municipal de cowork, laboratorios de fabricación digital y eventos. Hasta este proyecto registraba el ingreso de personas y la reserva de espacios con herramientas separadas: un libro de firmas, correos, planillas, formularios de Google y un panel de Power BI que reunía los datos sin depurarlos. El resultado era una carga administrativa alta, reservas de laboratorio que tardaban de horas a semanas en confirmarse y datos que no permitían saber con certeza quién usaba cada espacio.

Para resolverlo, el equipo keypoint desarrolló **Keypoint Hub Providencia**, una aplicación web que reúne en una sola plataforma el registro de usuarios con una credencial QR, el control de entradas y salidas en recepción, la reserva de salas, de la sala gaming y de las máquinas de los laboratorios, las certificaciones, las penalizaciones, los eventos y un panel de datos. El sistema tiene una app para las personas usuarias y otra para el equipo del Hub, con permisos por credencial: recepción, encargado de laboratorio, analista de datos y administración.

La reserva de laboratorios quedó automatizada: se confirma en el momento si la persona tiene la certificación, saldo de horas y el horario libre, y al encargado solo le queda revisar el archivo. La asistencia se confirma en dos pasos (entrada en recepción y QR pegado en el espacio), lo que permite descontar el tiempo real de uso. La recepción sigue funcionando sin internet. Los datos personales se guardan cifrados, la app no usa cookies ni rastreo, cumple las pautas de accesibilidad WCAG 2 A y AA y está disponible en español, inglés y portugués.

Entre el 17 y el 30 de noviembre el sistema pasó de la versión 2.1 a la **2.9.4**. En ese periodo se sumaron los encargados por laboratorio, el borrado de datos, la reserva en dos pasos, el formulario de registro configurable, los textos legales y un trabajo de rendimiento que redujo la pantalla de ingreso de 131 KB a 5 KB. El proyecto también creó una identidad propia: **KeyPoint Systems** y su mascota 3D, **Keybot**, que presenta el sistema en videos, stands, el pitch y los trípticos.

El sistema fue probado por el equipo con 16 programas de pruebas automáticas, más las pruebas del núcleo, en la demostración y con el servidor real con PostgreSQL. Las pruebas con personas usuarias del Hub siguen pendientes, por lo que los indicadores del piloto todavía no tienen medición.

## 1. Introducción

### 1.1 Contexto

El edificio del Hub Providencia tiene dos pisos. En el primero están el cowork, de uso libre, la recepción y dos salas de reuniones, para 8 y 10 personas. En el segundo están la sala gaming con seis computadores; los laboratorios de impresión 3D de filamento, impresión 3D de resina, corte láser y textil; un auditorio de unas 60 personas, y las residencias para pymes, con 30 cupos. La administración estima un aforo cercano a 130 personas en el primer piso y 80 en el segundo. Recepción atiende alrededor de 100 personas al día y el Hub organiza cerca de dos charlas diarias, de 50 a 150 asistentes, además de certificaciones semanales y ferias de emprendimiento.

### 1.2 Objetivo general

Automatizar y centralizar el registro de personas y la reserva de espacios y máquinas del Hub Providencia en una aplicación web segura, simple de usar y lista para operar de forma permanente, que entregue a la administración datos confiables para decidir.

### 1.3 Objetivos específicos

1. Reemplazar el formulario por visita y el libro de firmas por un registro único con credencial QR.
2. Permitir reservar salas, sala gaming y laboratorios desde el teléfono, con confirmación inmediata y reglas claras.
3. Reducir el trabajo de los encargados de laboratorio a la revisión técnica de los archivos.
4. Dar a recepción una herramienta rápida para entradas, salidas, registros y reservas asistidas, incluso sin internet.
5. Ofrecer a la administración un panel de ocupación y estadísticas sin exponer datos personales.
6. Proteger los datos personales conforme a la legislación chilena vigente.
7. Documentar el sistema para su operación: manual, trípticos por cargo, preguntas frecuentes e instrucciones de instalación.

### 1.4 Estructura del informe

El capítulo 2 describe el problema y el 3, las alternativas que se evaluaron. El 4 presenta el producto y el 5, su diseño técnico. El 6 relata el proceso de desarrollo y el 7, la identidad visual y Keybot. El 8 resume las características nuevas desde la segunda entrega, el 9 los resultados, el 10 los alcances y limitaciones, y el 11 el trabajo futuro. El capítulo 12 cierra con las conclusiones.

## 2. El problema

### 2.1 Cómo funcionaba el Hub

Cada espacio se gestionaba con un mecanismo distinto:

- **Laboratorios.** La persona enviaba por correo el archivo a imprimir o cortar. El encargado estimaba el tiempo con el software de cada máquina y proponía bloques. Para pedir una hora la persona debía estar registrada y haber aprobado la certificación del laboratorio. El proceso tardaba de horas a semanas y dependía de una sola persona.
- **Cowork.** Es libre y sin reserva, pero cada visita obligaba a llenar un formulario de Google completo, de 2 a 10 minutos. Parte de las personas no se registraba y no había forma de saber si quedaban puestos antes de llegar.
- **Salas de reuniones.** Se pedían en persona en el mesón, sin agenda ni límites de tiempo.
- **Sala gaming y residencias.** Se anotaban en un libro con hora, nombre, emprendimiento y firma.
- **Eventos y certificaciones.** Las inscripciones iban por formularios separados.

El problema central era la descentralización: cada equipo trabajaba en sus propias planillas, los datos se asignaban a mano y el consolidado en Power BI no estaba limpio.

### 2.2 Personas afectadas

- **Administración del Hub:** dedicaba tiempo a consolidar planillas y responder correos, sin datos confiables para decidir horarios, personal o distribución de espacios.
- **Encargados de laboratorio y de la sala gaming:** calculaban tiempos a mano y coordinaban cupos por correo.
- **Recepción:** registraba ingresos, coordinaba salas y respondía consultas de disponibilidad sin una herramienta que la respaldara.
- **Comunidad de usuarios:** emprendedores, pymes, estudiantes, residentes y público general de todas las edades, incluidos menores de edad y adultos mayores que prefieren sistemas conocidos.

### 2.3 Evidencias

| Evidencia | Consecuencia |
|---|---|
| Registro de cowork en cada visita, de 2 a 10 minutos | Filas en recepción y personas que evitan registrarse |
| Reservas de laboratorio por correo, de horas a semanas | Máquinas subutilizadas y carga para el encargado |
| Libro, correos, formularios y Power BI sin integración | Datos duplicados, difíciles de buscar y con riesgo de corrupción |
| Sin protocolo de inasistencias | Cupos perdidos sin consecuencia |
| Sin agenda para salas de reuniones | Conflictos de uso y consultas constantes al mesón |
| Sin registro de fallas de máquinas | No se sabe qué equipos fallan ni con qué frecuencia |

Las evidencias son cualitativas: provienen de la visita al Hub y de las respuestas de su administración. La línea base cuantitativa se levantará durante el piloto.

### 2.4 Pregunta de diseño

¿Cómo podríamos automatizar el sistema de registro y reserva de espacios del edificio del Hub Providencia?

## 3. Soluciones consideradas

### 3.1 Alternativas de solución

Se evaluaron tres alternativas: una aplicación móvil nativa, tótems de autoatención y una aplicación web. Se eligió la aplicación web porque no requiere instalación, funciona en cualquier teléfono o computador, tiene menor costo de desarrollo y mantenimiento, y podía estar lista en el plazo del piloto.

| Criterio | Peso | App móvil | Tótem | Web app |
|---|---|---|---|---|
| Acceso sin instalación | 25 % | 2 | 3 | 5 |
| Inclusión de usuarios con baja alfabetización digital | 15 % | 2 | 4 | 4 |
| Costo de desarrollo y mantenimiento | 20 % | 2 | 1 | 4 |
| Plazo de implementación | 20 % | 2 | 2 | 5 |
| Integración con reservas y análisis de datos | 10 % | 5 | 3 | 5 |
| Escalabilidad | 10 % | 4 | 3 | 4 |
| **Puntaje ponderado** | | **2,50** | **2,55** | **4,55** |

Los puntajes son una evaluación del equipo, no una medición. El tótem y la app móvil quedaron descartados como solución principal, pero el sistema deja la puerta abierta a ambos: la app web se instala en el teléfono como una app más, y la pantalla de recepción puede quedar fija en un equipo del mesón con un lector de QR, que es en la práctica un tótem atendido.

### 3.2 Decisiones descartadas durante el desarrollo

Además de la elección inicial, el proyecto evaluó y descartó varias ideas. Se dejan registradas porque explican la forma final del sistema.

| Idea evaluada | Por qué se descartó | Qué se hizo |
|---|---|---|
| QR con nombre y RUT de la persona | Exponía datos personales a quien fotografiara el código | El QR lleva solo el ID del perfil (por ejemplo, HUB-00007) |
| Usar un framework de interfaz (React u otro) | Más peso en teléfonos y más dependencias que mantener | JavaScript sin frameworks; la app pesa menos de 600 KB |
| Una base de datos aparte para el formulario configurable | Duplicaba la gestión de permisos, cifrado y borrado | Una columna cifrada en el perfil y la definición en la configuración |
| Banner de cookies | La auditoría mostró que la app no usa cookies, analítica ni rastreo | Se cargan servicios de Google solo si la persona elige «Continuar con Google» |
| Recortar el historial del equipo a 30 días para acelerar | Datos lo usa para periodos de hasta tres meses | Sincronización por diferencias: el historial viaja una sola vez |
| Cargar los datos pantalla por pantalla | Con 355 ms por viaje, más viajes empeoran la espera | Vista liviana al entrar y el resto por detrás |
| Guardar datos personales en el dispositivo para entrar más rápido | Dejaba datos de otras personas en los equipos de recepción | Solo se guarda la vista pública, sin personas ni fotos |
| Crear cuentas automáticamente al importar los históricos | El registro debe ser una decisión de cada persona | La importación se guarda solo como estadística |
| Criollo haitiano como cuarto idioma | No había quien revisara las traducciones | Se pospuso |

### 3.3 Referentes

| Referente | Qué se rescató |
|---|---|
| Aplicaciones de reserva de canchas | Grilla de horarios por recurso y confirmación inmediata |
| Compra de entradas de cine | Selección visual de puestos libres u ocupados (sala gaming) |
| Sistemas de gestión de visitantes (por ejemplo, Envoy) | Credencial digital y registro de entrada y salida |
| Software de reserva de espacios (por ejemplo, Skedda) | Reglas por tipo de espacio y panel de administración |
| Sitios web de Apple | Diseño sobrio: fondos neutros, un color de acento y listas agrupadas |

## 4. El producto: Keypoint Hub Providencia

### 4.1 Visión general

Keypoint Hub Providencia es una aplicación web con dos apps dentro del mismo sistema. La **app de usuarios** reúne la credencial QR, las reservas, las certificaciones, las horas de laboratorio, los avisos y el perfil. La **app del equipo** reúne recepción, revisión de archivos, certificaciones, espacios, agenda, datos y configuración; cada persona ve solo las secciones de sus credenciales, y una misma persona puede tener varias.

El sistema se publica de dos formas: una **demostración** en GitHub Pages con 160 personas ficticias y tres meses de actividad de ejemplo, guardados en cada navegador, y la **versión real**, con servidor y base de datos PostgreSQL. Ambas usan el mismo código de reglas.

!!fila{w=1.9} img/login.png|Ingreso con lo que ofrece el Hub. ;; img/u-inicio.png|Inicio: banners, credencial QR y ocupación. ;; img/u-gaming.png|Sala gaming: elegir un computador como en el cine.

### 4.2 Qué puede hacer cada cargo

| Credencial | Funciones principales |
|---|---|
| Persona usuaria | Registrarse una vez, entrar y salir con su QR, reservar salas, sala gaming y laboratorios, inscribirse en certificaciones y eventos, ver sus horas, descargar diplomas, reportar fallas, gestionar sus datos y su privacidad |
| Recepción | Registrar entradas y salidas con lector USB, cámara o RUT, también sin internet; registrar usuarios y hacer reservas asistidas; iniciar y terminar reservas; actualizar datos; ver la agenda |
| Encargado de laboratorio | Revisar archivos (aprobar, observar o rechazar), gestionar certificaciones y diplomas, penalizar o premiar horas, bloquear horarios y revisar fallas, solo en sus laboratorios |
| Analista de datos | Ver estadísticas sin nombres ni RUT, comparar variables, descargar los datos en CSV e importar históricos |
| Administración | Todo lo anterior, más espacios y plano, eventos y banners, apariencia, reglas, formulario de registro, empleados y credenciales, restricciones de acceso, borrado de datos y auditoría |

### 4.3 Recorrido de una persona usuaria

1. **Registro.** Completa el formulario con su RUT, RUT provisorio o pasaporte, nombre, fecha de nacimiento, correo y los datos que el Hub pida. Acepta las declaraciones y marca la casilla de Términos y Política de privacidad, que viene sin marcar. Confirma su correo con un código de 6 dígitos.
2. **Menores de edad.** Si tiene menos de 18 años, indica el ID o el RUT de un adulto con perfil en el Hub, que debe autorizarlo desde su app y queda como responsable.
3. **Credencial.** Recibe un QR que contiene solo su ID. Lo muestra en recepción al entrar y al salir.
4. **Reserva.** Elige el espacio, el día y los bloques. Las salas admiten asistentes; la sala gaming, un computador o la sala completa; los laboratorios piden el archivo y el tiempo que indica su programa.
5. **Uso en dos pasos.** Con su entrada al Hub registrada, toca «Entrar a tu reserva» y escanea el QR pegado en la puerta del espacio. Al terminar, toca «Terminar» y pasa por recepción dentro de 5 minutos. Así se descuenta el tiempo real y queda registrada en el cowork.

!!fila{w=1.9} img/u-qra.png|«Entrar a tu reserva» bajo el QR. ;; img/u-entrar.png|Escanear el QR del espacio. ;; img/u-pendiente.png|Plazo para pasar por recepción.

### 4.4 Laboratorios y certificaciones

La reserva de laboratorio se confirma de inmediato si la persona tiene la certificación, saldo de horas del mes y el horario está libre. El tiempo declarado se redondea hacia arriba a horas completas y se dejan 30 minutos entre trabajos. El encargado descarga el archivo y lo aprueba, lo observa (la reserva sigue) o lo rechaza (la reserva se libera y las horas se devuelven); su comentario llega al perfil y al correo de la persona.

Las certificaciones son semanales (láser los martes, resina los miércoles, filamento los jueves y textil los viernes, a las 12:00), con 6 cupos y 90 minutos por defecto. Admiten niveles, periodo de vigencia, valor, instructor y lugar de las sesiones, que puede quedar bloqueado. Quien aprueba descarga su diploma en PDF.

### 4.5 Recepción

La pantalla de recepción se instala como app en el computador del mesón. El lector USB escribe el código y presiona Enter solo; la primera lectura del día marca la entrada y la siguiente, la salida. La ficha muestra nombre, documento, reservas de hoy y avisos pendientes, para comunicárselos a quien no usa correo ni celular. Si se corta internet, los escaneos quedan guardados en el equipo y se envían solos al volver la conexión.

![Recepción: lectura de código, ficha de la persona y últimos movimientos.](img/a-scan.png){w=6.3}

### 4.6 Administración y datos

El panel muestra las personas dentro del Hub, las reservas y archivos pendientes, la ocupación por piso, un mapa de calor de los últimos 30 días, la proyección de las próximas horas y un plano en vivo. La administración configura espacios y equipos, dibuja el plano de cada piso, publica eventos y banners, define las reglas y el horario, decide qué datos se piden al registrarse y asigna credenciales.

La pantalla Datos resume el periodo elegido: visitas, personas distintas, uso por espacio, horas por laboratorio, mapa de calor, comuna, actividad, ocupación, género, edad, movilidad reducida, inasistencias, fallas y las respuestas a las preguntas agregadas al formulario. La analista ve a las personas como «Usuario 000xx» y es la única credencial que descarga los datos.

![Panel de administración.](img/a-panel.png){w=6.3}

### 4.7 Privacidad, textos legales y avisos

La Política de privacidad y los Términos y condiciones se generan solos con el contacto configurado y las preguntas que realmente pide el formulario, en los tres idiomas, citando las leyes 19.628 y 21.719. Quedan como borrador para la revisión de la Municipalidad. La aceptación se registra con su versión y fecha. Desde su perfil, cada persona puede pedir una copia de sus datos, pedir su eliminación o eliminar su cuenta y restablecerla después con su RUT. Los avisos por correo traen un enlace firmado para dejar de recibirlos; los códigos y mensajes de la cuenta llegan siempre.

### 4.8 Accesibilidad, idiomas y ayuda

Toda la app se usa con teclado, con «Saltar al contenido», foco en el título de cada pantalla y cierre de ventanas con Esc. Hay tema claro, oscuro o según el dispositivo, texto grande y mayor contraste, y las imágenes de los banners exigen texto alternativo. La app de usuarios está en español, inglés y portugués, incluidas las ayudas, los recorridos guiados, las preguntas frecuentes y los textos legales. Cada pantalla tiene un botón de ayuda con un recorrido guiado.

### 4.9 Reglas por defecto

Todas se cambian en Reglas o en el detalle de cada espacio.

| Regla | Valor por defecto |
|---|---|
| Horario de atención | Lunes a jueves de 8:30 a 18:00; viernes de 8:30 a 17:00 |
| Bloques de salas y sala gaming | 50 minutos con 10 de pausa (50, 110, 170 minutos…) |
| Saldo de horas | 48 h al mes por laboratorio y sala gaming; se reinicia el día 1 |
| Reservas activas por persona | 3 |
| Tolerancia y cancelación | 15 minutos |
| Plazo para pasar por recepción tras «Terminar» | 5 minutos |
| Edades para registrarse | De 4 a 95 años; menores de 18 con adulto responsable |
| Archivos de laboratorio | Hasta 4 GB; 3D: .stl .3mf .obj .ctb; láser: .svg .dxf .pdf .png .jpg |

## 5. Diseño técnico

### 5.1 Arquitectura

El sistema se organiza en cuatro capas: acceso, presentación, aplicación y datos. El navegador se conecta por HTTPS al servidor a través de Tailscale Funnel, que entrega una dirección pública con certificado sin abrir puertos en la red de la casa o del Hub.

![Arquitectura de Keypoint Hub Providencia.](img/arquitectura.png){w=6.5}

### 5.2 Componentes

| Componente | Tecnología | Función |
|---|---|---|
| Interfaz | JavaScript sin frameworks, HTML y CSS, instalable como app (PWA) | Pantallas de usuarios y del equipo, en tres idiomas |
| Núcleo de reglas | Módulos JavaScript compartidos | Reglas de negocio y permisos; los mismos en el navegador y en el servidor |
| Servidor | Node.js 22, sin frameworks | API de 72 operaciones, sesiones, archivos, correo y tareas periódicas |
| Base de datos | PostgreSQL 16 | 29 tablas con restricciones de integridad |
| Correo | Nodemailer con una cuenta de Google | Códigos, confirmaciones y avisos con enlace de baja |
| Publicación | GitHub Pages, GitHub Actions y Tailscale Funnel | App en internet y conexión segura con el servidor |
| Instalación alternativa | Docker Compose | Servidor del Hub |

El mismo código de reglas corre en el navegador para la demostración y en el servidor para la operación real, lo que evita diferencias entre ambas. El código suma unas 5.600 líneas de JavaScript entre la interfaz, el núcleo y el servidor.

### 5.3 Datos

Las 29 tablas se agrupan en configuración, personas y sesiones, espacios y equipos, reservas y asistentes, visitas, certificaciones, archivos, penalizaciones, eventos, notificaciones, fallas, solicitudes de datos y auditoría. Una restricción de exclusión impide que dos reservas activas ocupen el mismo equipo al mismo tiempo. Cada operación se ejecuta en una transacción: si algo falla, se deshace completa.

Con 300 visitas y 100 reservas diarias, la base crece unos 40 MB al año. Lo que más ocupa son los archivos de trabajo, que se eliminan solos: los rechazados a los 7 días y los aprobados después de al menos 30.

### 5.4 Seguridad

- RUT, correo, teléfono y respuestas del formulario cifrados en la base con AES-256-GCM; la clave vive en un archivo aparte (`.data-key`).
- Contraseñas guardadas con PBKDF2 (120.000 iteraciones), nunca en texto.
- Sesiones por dispositivo, firmadas y revocables, que se invalidan al cambiar la contraseña.
- Permisos por credencial aplicados en el servidor: cada persona recibe solo los datos que puede ver.
- Consultas parametrizadas contra inyección SQL, política de seguridad de contenido (CSP) y límites de intentos de ingreso por cuenta y por dirección.
- Imágenes servidas con una dirección firmada por su contenido, imposible de adivinar.
- Registro de auditoría de las acciones del equipo.

El informe incluye un plan ante filtraciones: contener (cambiar `SESSION_SECRET`, revocar credenciales), evaluar con la auditoría, notificar según indique la asesoría jurídica del Hub, corregir y documentar.

### 5.5 Rendimiento

El servidor del piloto es un notebook conectado por Tailscale Funnel, con 355 ms de ida y vuelta medidos en el Hub y un ancho de banda limitado. Por eso el trabajo de rendimiento se centró en lo que viaja y no en el servidor, que responde en milisegundos:

- **Respuestas por diferencias (2.9.1):** el servidor recuerda la última vista enviada a cada sesión y responde solo lo que cambió.
- **Imágenes aparte (2.9.3):** fotos, banners y diplomas viajaban dentro de los datos; ahora se descargan una vez y quedan en la caché del navegador.
- **Ingreso inmediato (2.9.3):** la pantalla de ingreso usa la vista pública guardada en el dispositivo y el equipo recibe primero los dos últimos días.
- **Compresión brotli (2.9.2)** y lector de QR cargado solo al abrir la cámara (2.9.4).

### 5.6 Despliegue y operación

La app se publica en GitHub Pages con cada cambio en la rama principal, después de pasar las pruebas automáticas. El servidor corre en el notebook Acer Nitro 5 de Roderick Grez, con un acceso directo que lo inicia; la base se actualiza sola al arrancar, sin perder datos. El responsable técnico en producción será quien designe el Hub. Las tareas de operación (respaldo diario de la base, de la carpeta de archivos y de la clave de cifrado; actualización de dependencias; alta y baja de personal) están descritas en el manual y en las instrucciones de instalación.

## 6. Proceso de desarrollo

### 6.1 Metodología

El equipo trabajó con ciclos cortos inspirados en Scrum y validaciones frecuentes con la administración del Hub, con docentes y con otros equipos. Cada versión siguió el mismo ciclo: solicitud a partir de las pruebas y comentarios; preguntas sobre los puntos ambiguos antes de construir; desarrollo; verificación automática; entrega comprimida sin claves ni datos privados, y puesta en marcha en el servidor.

| Integrante | Rol |
|---|---|
| Roderick Grez | Desarrollo de la aplicación y de Keybot; diseño de la interfaz |
| Cesar Aravena | Calidad (QA), mediación con el Hub, diseño de la interfaz, presentaciones |
| Constanza Martinez | Área de negocios, equipo y toma de requerimientos, diseño de la interfaz |
| Diego Donoso | Logística, presentaciones y propuestas |
| Maite Martinez | Apoyo en varias áreas, presentaciones y propuestas |

### 6.2 Uso de inteligencia artificial

El desarrollo se hizo en sesiones de trabajo con un asistente de programación basado en inteligencia artificial (Claude, de Anthropic), dirigido por Roderick Grez. El equipo definió los requerimientos, tomó las decisiones de diseño, probó cada versión y la instaló. El asistente escribió código, pruebas y documentación, y antes de construir planteó preguntas sobre los casos ambiguos. Keybot se construyó con scripts de Python para Blender y su primera versión 3D se hizo con GPT. La app lo declara en su pie: «Diseñada por KeyPoint Systems con herramientas de IA».

### 6.3 Línea de tiempo

| Fecha | Versión | Hito |
|---|---|---|
| Octubre 2026 | 0.1 a 0.3 | Levantamiento, informe, mockup y primer front end |
| Noviembre 2026 | 1.0 | Primera entrega completa: app, base de datos, servidor, manual y trípticos |
| Noviembre 2026 | 2.0 a 2.1 | Puesta en marcha real con GitHub Pages, el Acer y Tailscale |
| 17 de noviembre | — | Segunda entrega del informe Capstone |
| 19 de noviembre | 2.2 a 2.4 | Seguridad, encargados por laboratorio, borrado de datos, agenda y ayuda |
| 20 de noviembre | 2.5 | Reserva en dos pasos y QR de cada espacio |
| 22 de noviembre | 2.6 a 2.7 | Ayudas en tres idiomas, primer informe de QA, cuentas y certificaciones |
| 23 de noviembre | 2.8 | Formulario de registro configurable |
| 23 y 24 de noviembre | — | Keybot: reconstrucción en Blender y versión de producción; videos comerciales |
| 24 de noviembre | 2.9.0 a 2.9.2 | Textos legales, accesibilidad, rendimiento y diagnóstico |
| 26 de noviembre | 2.9.3 | Carga rápida |
| 28 de noviembre | 2.9.4 | Buscadores; videos de stand y pitch |
| 30 de noviembre | 2.9.4 | Poses de Keybot por cargo y documentación final |

### 6.4 Control de calidad

Cada versión se verificó con pruebas automáticas antes de entregarse: pruebas de las reglas del núcleo; recorridos con Playwright en el navegador, en modo demostración y contra el servidor real con PostgreSQL; actualización de una base de la versión anterior; seguridad; accesibilidad con axe-core en tema claro y oscuro; tamaños de pantalla de 320 a 1920 px; idiomas, y carga con 50 sesiones simultáneas. Las pruebas de cada versión se repiten en las siguientes. Los defectos encontrados se corrigieron antes de entregar y quedaron documentados en el informe de QA.

## 7. Identidad y comunicación: KeyPoint Systems y Keybot

### 7.1 KeyPoint Systems

El equipo presenta el sistema bajo la marca **KeyPoint Systems**, con un logo de edificios rodeados por una órbita, una paleta de azules y cian y el eslogan **«Entregando soluciones, no funciones.»** La marca convive con la del Hub Providencia, que autorizó el uso de su logo en los videos.

### 7.2 Keybot

Keybot es el robot mascota de KeyPoint Systems. Se creó para explicar la app de forma cercana en videos, stands, presentaciones y material impreso, sin depender de texto largo. Pasó por cuatro etapas:

1. **Lámina conceptual:** robot de proporciones chibi, con visor oscuro donde se dibuja la cara, orejeras con anillo de luz, aro orbital turquesa y el logo en el pecho; vistas, 20 expresiones, poses y paleta.
2. **Primer modelo 3D con GPT:** sirvió para ver al personaje en 3D, pero se alejaba de la lámina. El 23 de noviembre se decidió reconstruirlo en lugar de corregirlo pieza por pieza.
3. **K-Point v2 en Blender:** modelo propio generado con un script de Python, con esqueleto de 11 huesos y las 20 expresiones como texturas.
4. **Keybot v3:** versión optimizada como personaje de videojuego, con texturas horneadas que imitan las líneas de una impresión 3D (Keybot se ve como una pieza hecha en el laboratorio del Hub), un atlas de 20 caras que se cambia con un número y unos 38.000 triángulos, para renderizar en minutos en un notebook.

![Evolución de Keybot, de la lámina conceptual al personaje de producción.](img/keybot/evolucion.jpg){w=6.5}

### 7.3 Usos

- **Videos comerciales** (90 a 120 s): uno para usuarios y otro para el personal del Hub, con 21 planos animados, fotos del Hub, música, QR y tarjetas de cierre.
- **Videos de stand** (90 s, en bucle y sin audio): grabaciones reales de la app cuadro a cuadro, con subtítulos, el eslogan y un 30 % de la pantalla libre para que Keybot entre y salga con globos de diálogo.
- **Pitch** de 2 minutos ante la universidad y el Hub: Keybot abre saludando y cierra invitando al stand.
- **Trípticos a color:** una pose por cargo en la portada.

!!fila{w=3.1} img/keybot/video-usuarios.jpg|Video de stand para usuarios. ;; img/keybot/video-cierre.jpg|Cierre con logos, eslogan y QR de la app.

!!fila{w=1.15} img/keybot/usuario.png|Usuario ;; img/keybot/recepcion-izq.png|Recepción ;; img/keybot/encargado.png|Encargado ;; img/keybot/analista.png|Analista ;; img/keybot/admin-pulgar.png|Administración

## 8. Características nuevas desde la segunda entrega

La segunda entrega del informe (17 de noviembre) describía el sistema en su versión 2.1. Desde entonces se agregaron:

| Versión | Tema | Características |
|---|---|---|
| 2.2.0 | Seguridad y encargados | Cifrado de RUT, correo y teléfono; CSP y límites de intentos; encargados con uno o más laboratorios, que ven solo los suyos; cowork como zona por defecto |
| 2.3.0 | Datos, espacios y agenda | Borrado de historial, perfil o ambos con contraseña; edades de 4 a 95 años; agregar y eliminar pisos; certificación creada sola con el laboratorio; agenda con lista de horas bloqueadas |
| 2.4.0 | Ayuda y banners | Ayuda por pantalla con recorrido guiado; preguntas frecuentes; banners automáticos; orden de eventos |
| 2.5.0 / 2.5.1 | Reserva en dos pasos | QR de cada espacio; «Entrar a tu reserva» y «Terminar» con paso por recepción; oficina de pasantía; «Buscar reserva actual»; sesión guardada por dispositivo; diploma en PDF; variables ocultables en los gráficos |
| 2.6.0 | Idiomas y calidad | Ayudas, recorridos y preguntas frecuentes en inglés y portugués; primer informe de QA con 6 defectos corregidos |
| 2.7.0 | Cuentas y certificaciones | Eliminar y restablecer la cuenta con el RUT; pedir la eliminación de datos; periodo y lugar de las certificaciones con bloqueo |
| 2.8.0 | Formulario configurable | Campos del perfil visibles u obligatorios; preguntas nuevas de ocho tipos, con traducción y análisis en Datos; «Completa tu perfil» |
| 2.9.0 | Legal y accesibilidad | Política de privacidad y Términos en tres idiomas; casilla de aceptación; contacto del Hub; baja de avisos por correo; navegación con teclado; texto alternativo; auditoría de terceros |
| 2.9.1 / 2.9.2 | Rendimiento | Respuestas por diferencias; Reglas en una sola operación; diagnóstico de conexión; compresión brotli |
| 2.9.3 | Carga rápida | Imágenes con caché; ingreso sin esperar al servidor; historial por detrás; avisos de carga y barra de trabajo |
| 2.9.4 | Buscadores | Contenido legible sin JavaScript, datos estructurados, tarjetas para compartir, mapa del sitio; aviso con reintento si el servidor no responde |

## 9. Resultados

### 9.1 Lo que se construyó

| Indicador | Valor |
|---|---|
| Pantallas | 51 (25 de la app de usuarios y 26 del equipo) |
| Operaciones del servidor | 72, con permisos revisados en el servidor |
| Tablas de la base de datos | 29 |
| Idiomas | 3 en la app de usuarios |
| Documentos | Informe final, manual con preguntas frecuentes, bitácora, informe de QA, diez trípticos, textos legales y auditoría de terceros |
| Material de difusión | Keybot, dos videos comerciales, dos videos de stand y el pitch |

### 9.2 Pruebas

| Área | Resultado |
|---|---|
| Reglas del núcleo | Más de 110 verificaciones, más 77 del formulario y 43 de los textos legales: todas correctas |
| Funciones por versión en el navegador | 87 (versiones 1.2 a 1.4), 47 (2.7), 63 (2.8) y 71 (2.9.0): todas correctas |
| Servidor real con PostgreSQL | Sesiones (17), API (8), cuentas (30), formulario (28), textos legales (42), sincronización (41) y carga inicial (15) |
| Migraciones | Cada versión probada sobre una base de la anterior, sin pérdida de datos |
| Seguridad | 34 verificaciones: permisos, inyección SQL, tokens alterados, rutas, CORS, bloqueo por intentos |
| Accesibilidad (WCAG 2 A y AA) | 104 revisiones en tema claro y oscuro, sin infracciones |
| Tamaños de pantalla | 195 combinaciones de 320 a 1920 px, más inglés y portugués, sin desbordes |
| Carga | 50 sesiones simultáneas: 0 errores, p95 de 274 ms; escaneo en recepción con p95 de 46 ms |
| Buscadores y carga con red lenta | 12 y 13 verificaciones: todas correctas |

Las pruebas encontraron 10 defectos (D1 a D10), todos corregidos antes de entregar: contraste insuficiente de una etiqueta, desbordes en pantallas angostas, un bloqueo de cuentas que un tercero podía provocar, textos sin traducir, listas que volvían a su valor inicial dentro de las ventanas, desplegables que no abrían, el foco que se perdía al cambiar de pantalla y un enlace de baja que volvía atrás.

### 9.3 Rendimiento medido

| Medición | Antes | Después |
|---|---|---|
| Guardar Reglas (teléfono y red lenta simulados) | 12,6 s (2.9.0) | 0,34 s (2.9.1) |
| Escanear en recepción (misma simulación) | 0,86 s | 0,25 s |
| Datos que devuelve una acción del equipo | 1,1 MB | 1 a 2 KB |
| Pantalla de ingreso | 131 KB (2.9.2) | 5 KB (2.9.3) |
| Equipo al entrar | 228 KB | 26 KB, con el historial por detrás |
| Lighthouse en teléfono: rendimiento | 68 (2.9.3) | 82 (2.9.4) |
| Primer contenido visible | 4,5 s | 1,1 s |

Lighthouse también da 100 en SEO, 100 en accesibilidad y 96 en buenas prácticas.

### 9.4 Indicadores del piloto

El piloto con personas del Hub todavía no se realiza: el sistema solo ha tenido pruebas internas del equipo, con la demostración publicada y con el servidor en el notebook. Los indicadores definidos en la segunda entrega siguen vigentes y el sistema ya registra lo necesario para medirlos.

| Indicador | Meta | Cómo se medirá | Estado |
|---|---|---|---|
| Carga administrativa en registro, reservas y planillas | Reducción de al menos 40 % | Observación y entrevistas antes y después | Pendiente |
| Confirmación de una reserva de laboratorio | Inmediata; revisión del archivo en unos 15 minutos | Hora de la reserva y de la revisión, registradas | Inmediata en las pruebas; revisión pendiente |
| Reservas gestionadas fuera del correo | 90 % o más | Reservas en el sistema frente a correos | Pendiente |
| Ingreso de una persona ya registrada | Menos de 10 segundos | Observación en recepción | Escaneo de 0,25 s en pruebas; pendiente en terreno |
| Cobertura del registro de visitas | 90 % o más | Visitas registradas frente a conteo manual | Pendiente |
| Usabilidad (escala SUS) | 68 puntos o más | Encuesta del equipo keypoint | Pendiente |

## 10. Alcances y limitaciones

### 10.1 Alcance

El sistema automatiza y centraliza el registro de personas, las entradas y salidas, las reservas de salas, sala gaming y laboratorios, la asistencia en dos pasos, las certificaciones, las penalizaciones, la oficina de pasantía, los eventos y banners, la configuración de espacios y el plano, el formulario de registro, la gestión de datos personales y un panel de datos con descarga.

### 10.2 Fuera de alcance

- Los lockers (se usan con candado propio y sin registro) y el registro de residuos de laboratorio.
- Los cobros en línea.
- El control físico de puertas: el sistema queda listo para el pórtico con lector USB que el Hub está construyendo, porque ese lector escribe el código igual que un teclado.
- La validación del RUT contra un registro externo.

### 10.3 Limitaciones

- La validación del RUT es solo de formato (dígito verificador).
- La demostración en GitHub Pages guarda los datos en cada navegador; no se comparten entre equipos.
- El servidor está pensado para una sola instancia, adecuada para el volumen del Hub, y hoy corre en un notebook personal conectado por Tailscale, con el ancho de banda que esa red permita.
- Las pantallas del equipo están solo en español.
- Los textos legales son un borrador que debe revisar la Municipalidad, y el teléfono de contacto que trae el sistema es de ejemplo.
- El ingreso con Microsoft está previsto en la configuración, pero no activado.

### 10.4 Lo que no se ha verificado

- El uso con personas reales del Hub y los indicadores del piloto.
- Safari en iPhone y Firefox (las pruebas usan el motor de Chrome y Edge).
- La cámara de un teléfono leyendo un QR impreso y el lector USB real del mesón.
- El envío real de correos por Gmail y cómo muestran Gmail y Outlook el botón de baja.
- Lectores de pantalla (NVDA, VoiceOver) con personas que los usan.
- La instalación con Docker en el entorno del equipo.
- La indexación real en Google y la verificación en Search Console.
- Keybot impreso: los trípticos a color requieren una prueba de imprenta.

## 11. Trabajo futuro

1. Realizar el piloto en paralelo con el libro y el correo, medir los indicadores y aplicar la encuesta SUS.
2. Trasladar el servidor del notebook a un equipo del Hub con respaldo diario cifrado fuera del equipo.
3. Validar el RUT con una API externa.
4. Agregar doble factor a las cuentas de administración y encargar una revisión de seguridad externa.
5. Integrar el pórtico de acceso que construye el Hub.
6. Revisar con la Municipalidad los textos legales antes de la entrada en vigencia de la Ley 21.719, el 15 de octubre de 2027.
7. Acordar con el Hub las preguntas del formulario antes de abrir el registro masivo.
8. Verificar el sitio en Google Search Console y enlazar la app desde los canales del Hub.

## 12. Conclusiones

El proyecto respondió a la pregunta de diseño con un sistema completo y en funcionamiento. Keypoint Hub Providencia reemplaza el formulario por visita, el libro de firmas y las reservas por correo por una credencial QR y reservas confirmadas en el momento, y entrega a la administración un panel con datos que antes no existían o estaban dispersos.

Tres decisiones marcaron el resultado. La primera fue elegir una aplicación web sin frameworks y con un núcleo de reglas compartido: el mismo código corre en la demostración y en el servidor, y eso permitió probar cada regla una sola vez. La segunda fue tratar la privacidad como parte del diseño y no como un agregado: datos cifrados, QR sin datos personales, una analista que no ve nombres, textos legales generados desde la configuración real y ninguna cookie ni rastreo. La tercera fue medir antes de optimizar: la lentitud del servidor real no estaba en el código, sino en las imágenes que viajaban dentro de los datos, y solo se encontró midiendo en el lugar.

El trabajo también mostró los límites de probar sin usuarios. Las pruebas automáticas cubren reglas, permisos, accesibilidad y carga, pero no reemplazan a las personas del Hub usando el sistema en un día real. Ese es el siguiente paso, y el sistema ya registra lo necesario para medirlo.

Keybot y KeyPoint Systems le dieron al proyecto una forma de comunicarse más allá de la pantalla: videos, stands, el pitch y trípticos que explican el sistema a quien nunca lo ha usado. Fiel a su eslogan, el equipo buscó entregar soluciones y no solo funciones.

## Referencias

Beck, K. et al. (2001). *Manifiesto para el desarrollo ágil de software*. https://agilemanifesto.org/

Brooke, J. (1996). SUS: A quick and dirty usability scale. En P. W. Jordan et al. (Eds.), *Usability evaluation in industry* (pp. 189-194). Taylor & Francis.

Congreso Nacional de Chile. (1999). *Ley N.º 19.628 sobre protección de la vida privada*. https://www.bcn.cl/leychile

Congreso Nacional de Chile. (2024). *Ley N.º 21.719 que regula la protección y el tratamiento de los datos personales*. https://www.bcn.cl/leychile

ISO/IEC. (2011). *ISO/IEC 25010:2011 Systems and software quality models*.

Nielsen, J. (1994). *Usability engineering*. Morgan Kaufmann.

OWASP Foundation. (2021). *OWASP Top 10:2021*. https://owasp.org/Top10/

Schwaber, K. y Sutherland, J. (2020). *La guía de Scrum*. https://scrumguides.org

World Wide Web Consortium. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/

## Anexos

| Anexo | Documento |
|---|---|
| A | Repositorio del sistema: código, base de datos (`database/schema.sql`, `database/seed.sql`) e instrucciones (`LEEME.txt`) |
| B | Manual de uso con preguntas frecuentes (`docs/manual.pdf` y `.docx`) |
| C | Trípticos por cargo, en blanco y negro y a color (`docs/tripticos/`) |
| D | Bitácora de desarrollo (`docs/bitacora-desarrollo.pdf` y `.docx`) |
| E | Informe de QA (`docs/informe-qa.pdf`) |
| F | Política de privacidad, Términos y condiciones y auditoría de terceros (`docs/`) |
| G | Preguntas frecuentes en inglés y portugués (`docs/faq-en.pdf`, `docs/faq-pt.pdf`) |
| H | Bitácora de creación de Keybot y láminas del personaje (`docs/img/keybot/`) |
