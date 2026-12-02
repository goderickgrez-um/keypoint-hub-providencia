[[INDICE]]

## Cómo usar este manual

Este manual explica, paso a paso, cómo usar Keypoint Hub Providencia en cada cargo. Los capítulos 1 a 3 sirven a todas las personas; los capítulos 4 a 7 son para el equipo del Hub. El capítulo 10 reúne las preguntas frecuentes y el anexo, las tareas del responsable técnico.

| Si eres… | Lee |
|---|---|
| Persona usuaria del Hub | Capítulos 1, 2, 3 y las preguntas frecuentes para usuarios |
| Recepción | Capítulos 1, 3 y 4 |
| Encargado de laboratorio o de la sala gaming | Capítulos 1 y 5 |
| Administración | Capítulos 1, 4, 5, 6, 8 y el anexo |
| Analista de datos | Capítulos 1 y 7 |

Los valores que aparecen en este manual (minutos, horas, cupos, edades) son los que trae el sistema por defecto. Administración puede cambiarlos en Reglas, y la app siempre muestra los vigentes. Los nombres de botones y pantallas se escriben en **negrita**.

## 1. Qué es el sistema y cómo se organiza

Keypoint Hub Providencia reemplaza el libro de registro, los correos de reserva y las planillas por una sola aplicación web. Funciona en cualquier navegador, en teléfono o computador, y también puede instalarse como app.

Hay dos apps dentro del mismo sistema:

- **App de usuarios.** Credencial con QR, reservas, certificaciones, horas de laboratorio, avisos y perfil.
- **App del equipo.** Recepción, revisión de archivos, certificaciones, espacios, agenda, datos y configuración. Cada persona ve solo las secciones de sus credenciales.

| Credencial | Qué puede hacer |
|---|---|
| Recepción | Registrar entradas y salidas, registrar usuarios de forma asistida, actualizar datos, hacer reservas asistidas, iniciar y terminar reservas, ver la agenda |
| Encargado de laboratorio | Revisar archivos, gestionar certificaciones, penalizar o premiar horas, bloquear horarios y editar los laboratorios a su cargo |
| Analista de datos | Ver estadísticas sin nombres ni RUT, importar históricos y descargar los datos |
| Administración | Todo lo anterior, más espacios, plano, eventos, apariencia, reglas, formulario de registro, empleados, restricciones de acceso, borrado de datos y auditoría |

> Una misma persona puede tener varias credenciales, por ejemplo encargado y analista. Toda persona del equipo tiene además su perfil de usuario.

### 1.1 Entrar al sistema

Se entra con RUT o correo y contraseña, con un código de 6 dígitos que llega al correo (**Entrar con un código**), o con la cuenta de Google cuando administración lo habilite. Quien tiene credenciales del equipo pasa directo al panel; el botón de engranaje en la app de usuarios también lleva al panel, y **App de usuario** en el menú lateral vuelve.

La pantalla de ingreso muestra además qué se puede hacer en el Hub. Si el servidor del Hub no responde, la página lo avisa con **El sistema no está disponible**, con los botones **Reintentar** y **Probar la demostración**; el resto de la información sigue visible. La demostración usa datos de ejemplo guardados en el navegador y vale solo para esa pestaña: una barra arriba lo recuerda y **Volver al sistema** (o tocar **DEMO** en el encabezado) regresa al sistema real. La app de recepción no ofrece la demostración.

**Mantener la sesión iniciada.** La casilla viene marcada: en el teléfono propio la sesión queda abierta hasta tocar **Cerrar sesión** o cambiar la contraseña. En equipos compartidos hay que desmarcarla; así la sesión termina al cerrar la pestaña. Cada dispositivo tiene su propia sesión, y desde el perfil se puede cerrar la sesión en los demás.

!!fila{w=1.9} img/login.png|Pantalla de ingreso. ;; img/login-hub.png|Lo que ofrece el Hub, idiomas y pie. ;; img/u-reg.png|Crear cuenta.

### 1.2 Mensajes de carga

El servidor del piloto se conecta por internet, por lo que algunas acciones tardan un momento. La app lo indica siempre:

| Mensaje | Qué significa |
|---|---|
| **Conectando con el Hub…** | Primera visita en ese dispositivo: la app está trayendo la información pública |
| **Cargando tus datos…** | La sesión está guardada y la app está trayendo tus datos |
| Barra delgada arriba y **Guardando…** | Se está enviando un cambio al servidor; no hace falta tocar de nuevo |
| **Cargando el historial…** | Solo el equipo: los dos últimos días ya están; el historial completo llega en segundos |

>! **Modo demostración.** La versión publicada en GitHub Pages con la etiqueta DEMO guarda datos de ejemplo en el navegador. Cada computador tiene su propia copia, y **Restablecer datos de ejemplo** vuelve al estado inicial. La versión con servidor guarda todo en la base de datos del Hub.

## 2. Personas usuarias del Hub

### 2.1 Crear la cuenta

1. Toca **Crear cuenta** y completa los datos del formulario: documento (RUT, RUT provisorio o pasaporte), nombre, fecha de nacimiento, género, correo, celular, comuna, actividad en Providencia, ocupación y movilidad reducida. El RUT se escribe con guion, con o sin puntos (12.345.678-5); si termina en K, se escribe K.
2. Crea una contraseña de al menos 8 caracteres, acepta las tres declaraciones y marca la casilla **Acepto los Términos y condiciones y la Política de privacidad**. La casilla viene sin marcar; los botones de al lado abren cada documento en una ventana sin perder lo escrito. El registro acepta personas de 4 a 95 años.
3. Escribe el código de 6 dígitos que llega al correo para activar la cuenta. El código vence en 15 minutos.

**Menores de 18 años.** El formulario pide el ID o RUT de un adulto con perfil en el Hub (también se puede escanear su QR). El adulto recibe el aviso en su inicio y confirma con **Sí, autorizo**. Al aceptar queda como responsable ante accidentes, pérdida de equipos o mala conducta del menor. Si responde **No**, el menor recibe el aviso y puede pedirla a otra persona.

> También se puede crear la cuenta en el mesón de recepción, por ejemplo si la persona no tiene celular.

### 2.2 Inicio y credencial

El inicio muestra los banners de eventos, la credencial QR, la próxima reserva, la ocupación del Hub por piso y los cierres próximos. Los banners avanzan solos cada 5 segundos y se detienen cuando la persona desliza uno o usa las flechas; el botón de pausa los vuelve a activar. Durante un evento aparece **Marcar asistencia** sobre el QR.

Bajo el QR aparecen los botones del día: **Entrar a tu reserva** y **Terminar** (capítulo 3) y, para quien tenga pasantía asignada, **Entrar en oficina de pasantía**.

!!fila{w=1.9} img/u-inicio.png|Inicio: banners y QR. ;; img/u-reservar.png|Menú de reservas. ;; img/u-perfil.png|Perfil.

> El QR contiene solo el ID del perfil (por ejemplo HUB-00007), sin el RUT ni otros datos. Se puede mostrar desde el teléfono o una captura; quien no tenga teléfono dice su RUT en el mesón.

### 2.3 Reservar

- **Sala de reuniones:** elige sala, día y uno o más bloques seguidos de 50 minutos. Agrega a cada asistente con su ID o RUT; todos deben tener perfil.
- **Sala gaming:** elige un computador en la grilla (libre u ocupado) o la sala completa para un grupo.
- **Laboratorios:** requiere la certificación del laboratorio. Sube el archivo, indica el tiempo que entrega tu programa de laminado o corte y elige máquina y hora. La reserva se redondea a horas completas y se confirma de inmediato; el encargado revisa el archivo.
- **Certificaciones y eventos:** se reservan desde el mismo menú (secciones 2.5 y 2.6).

!!fila{w=1.9} img/u-gaming.png|Sala gaming: día, bloques y equipo. ;; img/u-sala.png|Sala de reuniones con asistentes. ;; img/u-lab.png|Laboratorio con saldo y archivo.

| Regla | Valor |
|---|---|
| Reservas activas a la vez | 3 |
| Bloques de salas y sala gaming | 50 minutos con 10 de pausa (50, 110, 170 minutos…) |
| Horas de laboratorio | 48 h al mes por laboratorio; se reinician el día 1 y no se acumulan |
| Cancelar sin perder horas | Hasta 15 minutos antes |
| Tolerancia de llegada | 15 minutos; después la reserva se libera y las horas no se devuelven |
| Archivos de laboratorio | Hasta 4 GB; 3D: .stl .3mf .obj .ctb; láser: .svg .dxf .pdf .png .jpg; también .zip y .rar |

### 2.4 Mis reservas, historial y fallas

En **Mis reservas** están las reservas y certificaciones activas, de la más cercana a la más lejana, y desde ahí se cancelan con **Cancelar reserva**. El inicio y el término de cada reserva se hacen con los botones bajo el QR (capítulo 3). En **Historial** se puede **Reportar una falla** de la máquina usada, eligiendo uno de los seis tipos más comunes u «Otra», con una descripción de hasta 1.000 caracteres. El aviso llega al encargado del laboratorio.

### 2.5 Certificaciones y diplomas

En **Reservar › Certificaciones** se ven las sesiones semanales y sus cupos. Cada certificación indica el periodo en que se imparte («Empieza el…», «Hasta el…»); terminado el periodo deja de mostrarse. Las sesiones llenas aparecen como **Llena** y, cuando todas las del periodo están llenas, la certificación dice **Sin cupos**. Se puede tener una sesión por certificación; la inscripción aparece en Mis reservas y en «Tu próxima reserva».

El encargado registra el resultado después de la sesión. Si apruebas, ya puedes reservar ese laboratorio, y en **Perfil › Certificaciones** aparece **Descargar diploma** (PDF).

!!fila{w=1.9} img/u-cert.png|Certificaciones. ;; img/u-diploma.png|Certificaciones con su diploma. ;; img/u-activas.png|Mis reservas.

### 2.6 Eventos

Toca el banner en Inicio o ve a **Reservar › Eventos** y toca **Inscribirme**. El día del evento marca tu asistencia desde Inicio con **Marcar asistencia**.

### 2.7 Perfil y configuración

En **Perfil** están los datos, las certificaciones, el uso de horas por laboratorio (**Mis horas**), las observaciones de los encargados (se pueden borrar), las penalizaciones vigentes, el historial y el estado de la sesión. En **Configuración** se elige tema (según el dispositivo, claro u oscuro), idioma (español, inglés o portugués), texto grande y mayor contraste, y se activan o desactivan los avisos por correo.

!!fila{w=1.9} img/u-config.png|Configuración. ;; img/u-sesion.png|Sesión guardada y cierre en otros dispositivos. ;; img/u-config-avisos.png|Avisos por correo y textos legales.

### 2.8 Completar el perfil

Si el Hub agrega preguntas obligatorias al formulario de registro, la app las pide al entrar en **Completa tu perfil**. Con **Guardar** queda listo; con **Ahora no** se sigue usando la app y se vuelve a pedir la próxima vez. Las respuestas se ven y se cambian en **Perfil › Editar mis datos**. Quien se registra después ve esas preguntas en «Más información».

!!fila{w=1.9} img/u-completar.png|Completa tu perfil. ;; img/u-reg-mas.png|Registro: «Más información». ;; img/u-perfil-respuestas.png|Respuestas en el perfil.

### 2.9 Privacidad y mis datos

En **Perfil › Configuración › Privacidad y mis datos** hay tres opciones:

- **Pedir una copia de mis datos:** avisa a administración.
- **Pedir la eliminación de mis datos:** la solicitud queda en revisión. Cuando administración la ejecuta, se borran el historial de visitas, los archivos, las observaciones y los avisos, y la comuna, actividad, ocupación, género, movilidad reducida, celular, foto y respuestas a las preguntas agregadas. Se conservan la cuenta, las certificaciones, las horas, las reservas y las penalizaciones. Llega un correo automático.
- **Eliminar mi cuenta:** con la contraseña, la cuenta queda inactiva: no se puede entrar ni usar el QR, y se cancelan las reservas e inscripciones futuras (las horas se devuelven). Llega un correo con los detalles.

**Restablecer la cuenta.** Si la persona vuelve a registrarse con el mismo RUT, el sistema le ofrece restablecer la cuenta y envía un código al correo que tenía (se muestra oculto, por ejemplo p•••@ejemplo.cl). Con el código recupera su ID, su QR, sus certificaciones, sus horas y su historial, con los datos nuevos del formulario. Sin acceso a ese correo, recepción la restablece revisando el carnet.

!!fila{w=1.9} img/u-priv.png|Privacidad y mis datos. ;; img/u-eliminar.png|Eliminar mi cuenta. ;; img/u-reopen.png|Código para restablecer.

### 2.10 Textos legales, contacto y avisos por correo

Al pie de cada pantalla están **Privacidad**, **Términos** y **Contacto**, el teléfono y el correo del Hub, la versión de la app y el crédito «Diseñada por KeyPoint Systems con herramientas de IA». La Política de privacidad explica qué datos se piden, para qué, quién los ve, cuánto tiempo se guardan y cómo pedir una copia o su eliminación; los Términos, las reglas de uso. Ambos están en los tres idiomas. Si el Hub publica una versión nueva, la app la pide al entrar, con la misma casilla.

Los **avisos por correo** (reservas, eventos, horas y archivos) terminan con un enlace para dejar de recibirlos; también se desactivan en **Configuración › Avisos por correo**. Los avisos siguen apareciendo en la app. Los códigos de acceso y los mensajes necesarios para la cuenta llegan siempre.

La app no usa cookies, analítica ni rastreo, por eso no muestra un aviso de cookies. Si el Hub activó el ingreso con Google, el servicio de Google se carga solo al tocar **Continuar con Google**.

!!fila{w=1.9} img/u-reg-terminos.png|Casilla de términos sin marcar. ;; img/u-privacidad.png|Política de privacidad. ;; img/u-contacto.png|Contacto del Hub.

## 3. Reserva en dos pasos: entrar y terminar

Con la confirmación en dos pasos (activada por defecto), una reserva empieza cuando la persona está dentro del Hub y escanea el QR pegado en la entrada del espacio. Así el tiempo que se descuenta es el real y recepción sabe quién está en cada laboratorio o sala.

### 3.1 Empezar la reserva

1. La persona registra su entrada al Hub en recepción, como siempre.
2. En su inicio toca **Entrar a tu reserva**. Se puede hacer desde 10 minutos antes de la hora reservada; si no se confirma dentro de 15 minutos, la reserva se libera.
3. Escanea el QR del espacio con la cámara o escribe el código que aparece bajo el QR. Aparece «Asistencia confirmada» y empieza a correr su tiempo.

!!fila{w=1.9} img/u-qra.png|Inicio con «Entrar a tu reserva». ;; img/u-entrar.png|Escanear o escribir el código del espacio. ;; img/u-encurso.png|Reserva en curso con «Terminar».

### 3.2 Terminar la reserva

1. Al terminar, la persona toca **Terminar** y confirma.
2. Tiene 5 minutos para acercarse a recepción y que escaneen su QR. El inicio muestra la hora límite.
3. Si recepción la escanea dentro del plazo, se registra la salida del laboratorio, se descuenta el tiempo real hasta el momento en que tocó «Terminar» y la persona queda en el cowork.

!!fila{w=1.9} img/u-terminar.png|Confirmación de «Terminar». ;; img/u-pendiente.png|Hora límite para pasar por recepción. ;; img/a-scan-m.png|Recepción: «Término registrado».

| Situación | Qué pasa |
|---|---|
| Toca «Terminar» y pasa por recepción a tiempo | Se cierra la reserva con el tiempo real y la persona sigue en el Hub, en el cowork |
| Toca «Terminar» y no pasa por recepción | El término no se toma en cuenta: la reserva sigue en curso y llega el aviso «Expiró el plazo para pasar por recepción» |
| Sale del Hub sin tocar «Terminar» | El escaneo de salida en recepción registra la salida del Hub y cierra la reserva en ese momento |
| No puede usar el teléfono | Recepción usa **Buscar reserva actual** y los botones Iniciar y Terminar (capítulo 4) |

> **QR de cada espacio.** Administración descarga el cartel desde el detalle del espacio y lo pega en la entrada. Si alguien copia el código o el cartel se daña, **Generar un QR nuevo** invalida el anterior.

### 3.3 Oficina de pasantía

Las personas con pasantía asignada ven **Entrar en oficina de pasantía** bajo su QR. Con la entrada al Hub ya registrada, tocan el botón y escanean el QR de la oficina; al irse, tocan **Salir de la oficina de pasantía** y quedan registradas en el cowork, sin plazo, hasta que marcan su salida en recepción. Si la oficina está llena según su aforo, el sistema lo avisa.

## 4. Recepción

Recepción usa la pantalla **Recepción y QR**, a la que también se llega con el botón QR arriba a la derecha. Se recomienda instalarla como app en el computador del mesón: en Chrome o Edge abrir `recepcion.html` y elegir **Instalar**.

![Recepción: lectura de código, ficha de la persona y últimos movimientos.](img/a-scan.png){w=6.3}

### 4.1 Registrar entradas y salidas

1. El cursor queda en el campo de código. El lector USB escribe el ID y presiona Enter solo; también se puede escribir el RUT o usar **Cámara**. La primera vez que se abre la cámara, el lector tarda un momento en cargar.
2. Con **Registro automático** activo, el primer escaneo del día marca la entrada y el siguiente la salida. Desactívalo para ver la ficha y confirmar con un botón.
3. La ficha muestra nombre, documento, correo, teléfono, reservas de hoy y avisos pendientes de la persona, para comunicárselos si no usa correo ni celular.

| Resultado | Qué hacer |
|---|---|
| Entrada o salida registrada (verde o azul) | Nada más |
| Acceso restringido (rojo) | Indicar a la persona la fecha de término que aparece; no se registra la entrada |
| Perfil pendiente | Falta confirmar el correo o la autorización del adulto responsable |
| Perfil incompleto | Falta un dato que pide el formulario: completarlo con **Actualizar datos** |
| Cuenta eliminada (rojo) | La persona eliminó su cuenta. Si quiere volver, revisar su carnet y tocar **Abrir en Usuarios › Restablecer cuenta** |
| No encontramos ese código | Registrar a la persona con **Registrar usuario nuevo** |

Si alguien no marca su salida, el sistema la cierra sola a la hora de cierre. Si la persona tiene una reserva para esa hora, su entrada la marca como asistida, aunque llegue hasta 15 minutos tarde.

### 4.2 Buscar reserva actual

El botón **Buscar reserva actual** muestra la ficha y las reservas de hoy de la persona sin registrar entrada ni salida. Junto a cada reserva aparecen **Iniciar** (dentro de su horario) y **Terminar** (si está en curso): sirven para quien no puede usar el teléfono, y desde el mesón el inicio y el término son inmediatos.

![Buscar reserva actual: ficha, reservas de hoy y botones Iniciar y Terminar.](img/a-scan-find.png){w=6.3}

Cuando la persona tocó «Terminar» en su teléfono y se la escanea dentro del plazo, el resultado es «Término registrado: queda en el cowork». Si no lo tocó, o ya venció el plazo, el escaneo registra su salida del Hub y cierra la reserva en curso.

### 4.3 Sin internet

La app de recepción sigue abierta sin conexión: los escaneos se guardan en el equipo y aparece un aviso con la cantidad pendiente. Al volver la conexión se envían solos (o con **Sincronizar**) y se actualizan las reservas de quienes entraron.

### 4.4 Registro, actualización de datos y reserva asistida

- **Registrar usuario nuevo** usa el mismo formulario, con correo y celular opcionales y sin contraseña; al terminar muestra su QR. Pide la cédula para revisar el RUT. Si el RUT corresponde a una cuenta que la persona eliminó, el sistema ofrece restablecerla.
- **Actualizar sus datos** (desde la ficha) permite corregir información, completar las preguntas del formulario o reemplazar un RUT provisorio por el definitivo.
- **Reserva asistida** abre las mismas pantallas de reserva a nombre de la persona, con sus mismas reglas.
- **Menores de 18:** pedir el ID o RUT del adulto responsable; él confirma desde su app.

![Próximas reservas del día y de los días siguientes.](img/a-prox.png){w=6.3}

## 5. Encargados de laboratorio y sala gaming

Cada encargado tiene uno o más laboratorios asignados por administración en **Empleados** y ve solo los datos de esos laboratorios: su panel «Mis laboratorios», reservas, archivos, certificaciones, fallas y personas que los usan. Las reservas se confirman solas cuando la persona está certificada, tiene saldo y el horario está libre: la tarea del encargado es revisar el archivo.

### 5.1 Revisión de archivos

La lista muestra nombre, peso, tiempo estimado, usuario y horario. El estado se indica con texto y color: en espera (amarillo), aprobado (verde), con observaciones o rechazado (rojo). Al tocar el nombre se descarga el archivo.

- **Aprobar:** confirma la reserva.
- **Observar:** abre un cuadro para escribir la observación; la reserva se mantiene.
- **Rechazar:** pide la observación, libera la reserva y devuelve las horas. La persona recibe el texto en su perfil y su correo.
- Solo el encargado puede borrar archivos. Los rechazados se borran solos a los 7 días; los aprobados se guardan al menos 30 días.

![Revisión de archivos.](img/a-rev.png){w=6.3}

### 5.2 Solicitudes

Reservas presentes y futuras de los espacios a cargo. Permite cerrar una reserva con su tiempo real o cancelarla con aviso a la persona.

### 5.3 Certificaciones

Elige la certificación y la sesión, y marca el resultado de cada inscrito (aprobado, reprobado o ausente). También se puede certificar directamente con ID o RUT, subir un diploma propio y crear certificaciones nuevas o por niveles (por ejemplo FDM 1 a FDM 5), con día, hora, cupos, duración, vigencia, valor y quién la imparte. El cuadro de personas certificadas tiene un buscador por nombre, RUT o ID, muestra seis personas y se agranda arrastrando su borde inferior o con **Mostrar todas**.

![Certificaciones: lista de la sesión, configuración y personas certificadas.](img/a-cert.png){w=6.3}

**Periodo y lugar.** En Configuración, **Desde** y **Hasta** definen el periodo en que se imparte: las sesiones semanales se crean solo entre esas fechas (sin fecha de término se crean las de las próximas 4 semanas). La certificación aparece para las personas usuarias apenas se guarda. **Lugar de las sesiones** permite usar otro espacio a cargo y, con **Bloquear ese lugar durante las sesiones**, nadie puede reservarlo a esa hora: las reservas que ya chocaban se cancelan, se devuelven sus horas y se avisa a cada persona. Si se cambia el día o la hora, las sesiones sin inscritos se rehacen; las que tienen inscritos se mantienen y el sistema lo avisa.

| Certificación | Día y hora por defecto |
|---|---|
| Corte láser | Martes, 12:00 |
| Impresión 3D de resina | Miércoles, 12:00 |
| Impresión 3D de filamento | Jueves, 12:00 |
| Textil | Viernes, 12:00 |

Todas duran 90 minutos, con 6 cupos y sin costo, salvo que se configure otra cosa.

![Periodo en que se imparte, lugar de las sesiones y bloqueo.](img/a-cert-periodo.png){w=6.3}

### 5.4 Penalizaciones y premios

En **Usuarios** busca a la persona y usa **Penalizar horas** o **Premiar con horas**, indicando laboratorio, horas y motivo. La persona recibe el aviso. Una penalización se puede perdonar con un toque. Administración puede penalizar en cualquier laboratorio; cada encargado, solo en los suyos. Las restricciones de acceso al Hub completo son solo de administración.

![Ficha de una persona con saldo, penalizaciones y actividad.](img/a-husr.png){w=6.3}

### 5.5 Fallas, agenda y QR del laboratorio

- **Fallas** muestra los reportes por máquina y por tipo en la semana, el mes, tres meses u otro periodo, y permite marcarlos como resueltos.
- En **Agenda y bloqueos** se bloquean horas o días de los espacios a cargo; las reservas afectadas se cancelan con aviso y devolución de horas.
- Una máquina fuera de servicio se desactiva en **Espacios › equipos**.
- En **Espacios › tu laboratorio** está el QR del laboratorio: descarga el cartel, imprímelo y pégalo en la entrada.

| Valor por defecto | Cantidad |
|---|---|
| Horas al mes por persona y laboratorio | 48 h |
| Tiempo entre trabajos | 30 minutos |
| Horas extra al mes para personal certificado | 6 h |

## 6. Administración

### 6.1 Panel

Personas dentro del Hub, reservas y archivos pendientes, ocupación por piso y espacio, mapa de calor de los últimos 30 días, proyección de las próximas horas y plano en vivo.

![Panel de administración.](img/a-panel.png){w=6.3}

### 6.2 Espacios y plano

La lista muestra cada espacio con tipo, piso, aforo, accesibilidad y encargado; **Editar** abre su detalle. Ahí se cambian aforo, horas mensuales por persona, minutos entre trabajos, espera antes de liberar, duración máxima, nivel de certificación, formatos de archivo, trabajos nocturnos y accesibilidad, y se agregan equipos con sus especificaciones. Para abrir un laboratorio nuevo: **Crear espacio**, marcar «Exige certificación» con el día y la hora de la sesión (la certificación se crea sola), agregar sus equipos y asignar su encargado en Empleados.

**Editar el plano del Hub** abre un editor de rectángulos por piso: agregar, arrastrar, cambiar tamaño desde la esquina, traer al frente o enviar atrás, unir dos rectángulos del mismo color en una zona, y asignar nombre, tipo, aforo, colores y el espacio vinculado. Al vincular una zona con un espacio se completan solos su nombre, tipo y aforo. En el plano también se agregan y eliminan pisos (eliminar un piso desactiva sus espacios y cancela con aviso sus reservas futuras). El plano alimenta el plano en vivo y el mapa de calor de Datos.

Un espacio sin historial se puede eliminar; si ya tiene visitas o reservas, se desactiva y se conserva para las estadísticas. En el detalle de cada espacio está su **QR**: **Descargar cartel para imprimir** genera una imagen lista para pegar en la entrada.

!!fila{w=3.1} img/a-esp.png|Espacios. ;; img/a-plano.png|Editor del plano.

![Detalle de un laboratorio: equipos y su QR.](img/a-espd.png){w=6.3}

### 6.3 Eventos y banners

Crea eventos con fecha, cupos y lugar, o avisos sin fecha. Cada uno lleva una imagen de banner (1200 × 400 px) y una imagen de anuncio que se abre al tocarlo. Al elegir cada imagen aparece su **texto alternativo**, obligatorio: una frase que describe lo que muestra la imagen («Personas mirando una impresora 3D»), para quienes usan lector de pantalla o cuando la imagen no carga. No repitas el título.

Los banners se muestran en el orden de la lista: se mueven con las flechas o con **Ordenar por fecha**. Los eventos en curso siguen visibles; los terminados aparecen en amarillo con la etiqueta «terminado», pasan solos al final y ya no se muestran. Los cupos nunca bajan de cero. Se puede descargar la lista de inscritos y asistentes.

![Eventos y banners con su orden.](img/a-eventos.png){w=6.3}

### 6.4 Agenda y bloqueos

Elige el espacio (o todo el Hub) y el día, toca las horas que quieres bloquear o liberar y revisa la lista **Horas bloqueadas**. Los cambios se aplican con **Guardar cambios** y una confirmación; las reservas afectadas se cancelan con aviso y devolución de horas. Para cerrar el Hub un día completo: **Todo el Hub › Bloquear el día completo**.

![Agenda: horas marcadas y lista de horas bloqueadas antes de guardar.](img/a-agenda.png){w=6.3}

### 6.5 Apariencia

Colores de fondo (con degradado de dos colores), tarjetas, texto, acento, texto sobre el acento y barras, por separado para tema claro y oscuro. El tema claro solo ofrece fondos claros y el oscuro, fondos oscuros. La app avisa cuando un texto queda con poco contraste. También se cambian el logo, el nombre y el lema.

### 6.6 Reglas

| Tarjeta de Reglas | Qué define |
|---|---|
| Horario y aforo | Horario de atención, aforo por piso, bloques, tolerancias y máximo de reservas activas |
| Reserva en dos pasos | Confirmación con el QR del espacio y plazo para pasar por recepción tras «Terminar» (5 minutos) |
| Pasantía | Oficina de pasantía y su aforo |
| Zona por defecto | Dónde queda registrada una persona que entra sin reserva (cowork) |
| Edades | Rango permitido para registrarse (4 a 95 años) |
| Correo y cuentas | Cuenta que envía los avisos, vigencia de los códigos, ingreso con Google o Microsoft |
| Dirección pública | Dirección de la app que llevan los QR y los enlaces de los correos |
| Contacto del Hub | Responsable, teléfono, correo, dirección y horario: aparecen en el pie, la ayuda, los correos y la Política de privacidad |
| Conexión con el servidor | **Medir la conexión**: cuánto tarda cada pedido en ir y volver, cuánto es trabajo del servidor y cuánto es la red |
| Últimos correos | Cada correo enviado con su tipo y **Ver**, que muestra el texto tal como sale, con su pie y enlace de baja |

>! El teléfono de contacto que trae el sistema es de ejemplo: reemplázalo por el real antes de abrir el registro.

!!fila{w=3.1} img/a-reglas-2.png|Reglas: dos pasos, pasantía y aforo. ;; img/a-reglas-contacto.png|Reglas: contacto del Hub.

### 6.7 Empleados

Agrega a una persona ya registrada como usuario, con su cargo y credenciales. Al darle la credencial de encargado de laboratorio se abre una lista para marcar sus laboratorios (uno o más) y se pide confirmación. El botón **Laboratorios** permite cambiarlos después.

### 6.8 Usuarios: pasantía, restricciones y borrado

- **Pasantía:** en la ficha, **Asignar pasantía** o quitarla.
- **Restringir acceso:** por horas, días o de forma permanente, con motivo. Recepción ve el aviso al escanear.
- **Borrar datos o perfil:** «datos personales» es lo que pide la persona desde su app (conserva certificaciones, horas, reservas y penalizaciones, y le envía un correo); «historial» borra visitas, reservas y archivos; «perfil» elimina la cuenta y deja el historial anónimo. Todas piden la contraseña de administración y no se pueden deshacer.
- **Solicitudes de eliminación de datos:** con la búsqueda vacía, Usuarios muestra las pendientes. En la ficha, **Eliminar sus datos** la ejecuta y **Descartar solicitud** la cierra sin cambios.
- **Cuentas eliminadas por la persona:** la ficha lo indica. Revisando el carnet, recepción o administración pueden **Restablecer cuenta**.
- **Auditoría:** registro de las acciones del equipo.

![Ficha vista por administración: pasantía, restricciones, borrado y reserva actual.](img/a-husr-admin.png){w=6.3}

### 6.9 Formulario de registro

En **Sistema › Formulario de registro** administración decide qué datos se piden al crear una cuenta. Documento, nombre, correo, fecha de nacimiento, contraseña y declaraciones son fijos: de ellos dependen el ingreso, el código QR, la regla de edad y los menores de edad.

**Campos del perfil.** Celular, comuna, actividad en Providencia, ocupación, género y movilidad reducida se pueden mostrar u ocultar y marcar como obligatorios u opcionales. Con **Opciones** se editan, ordenan y traducen las opciones de actividad, ocupación y género. Los cambios se aplican con **Guardar campos del perfil**.

- Ocultar un campo no borra lo que ya estaba guardado: deja de pedirse y de graficarse, y vuelve con sus datos si se muestra de nuevo.
- Si se cambia el nombre de una opción, los perfiles que la tenían pasan al nombre nuevo.
- Una opción quitada de la lista ya no se ofrece, pero quien la tenía la conserva.

**Preguntas agregadas.** **Agregar pregunta** crea una pregunta de una opción, varias opciones, sí o no, número (con mínimo y máximo), fecha, texto, teléfono o correo. Cada una lleva una ayuda opcional, su traducción al inglés y portugués, la marca de obligatoria y su lugar en la lista.

| Tipo de pregunta | Dónde se ve | En Datos |
|---|---|---|
| Una opción, varias opciones, sí o no | Registro, perfil, «Actualizar datos» y ficha | Barras por respuesta, con cuántas personas respondieron |
| Número | Igual | Rangos, promedio, mínimo y máximo |
| Fecha | Igual | Por mes |
| Texto, teléfono, correo | Igual, pero solo el equipo lo ve en la ficha | No se grafica ni lo recibe la analista |

- Si una pregunta nueva es obligatoria, a quienes ya están registrados se les pide **Completa tu perfil** al entrar.
- **Quitar** una pregunta u opción con respuestas la archiva: se conservan sus respuestas y se puede restaurar desde «Archivadas».
- **Descargar respuestas (CSV)** entrega todos los campos de cada persona. Las respuestas se guardan cifradas.

![Formulario de registro: campos del perfil y preguntas agregadas.](img/a-form.png){w=6.3}

## 7. Analista de datos

La pantalla **Datos** resume el periodo elegido (semana, mes, 3 meses u otro): visitas, personas distintas, usuarios registrados, edad promedio, movilidad reducida e inasistencias; visitas por espacio, horas de uso por laboratorio, personas por día, mapa de calor por día y hora, uso por zona del plano, actividad, género, ocupación, comuna, fallas de máquinas y las preguntas agregadas al formulario. Cada gráfico tiene **Ver datos en tabla**.

1. **Elige el periodo** arriba.
2. **Compara:** en los gráficos de barras, toca una variable (por ejemplo, Cowork) para ocultarla; la escala se ajusta a las demás. **Mostrar todas** la vuelve a mostrar. Ocultar cambia solo la vista, no los datos.
3. **Descarga:** **Descargar datos** entrega cuatro CSV (usuarios, visitas, reservas y fallas), separados por punto y coma, que se abren directo en Excel o Power BI.

> La analista ve a las personas como «Usuario 000xx», sin nombre, RUT ni contacto, y es la única credencial con la opción de descarga.

![Datos del Hub.](img/a-datos.png){w=6.3}

**Importar históricos.** Carga un CSV con las columnas `fecha;espacio;visitas`, exportado desde Power BI, Google Forms o el libro. Se guarda solo como estadística y no crea cuentas. Para revisar el resultado, elige en Datos el periodo de las fechas importadas.

## 8. Reglas por defecto

Todas se cambian en Reglas o en el detalle de cada espacio.

| Regla | Valor |
|---|---|
| Horario de atención | Lunes a jueves 8:30 a 18:00; viernes 8:30 a 17:00 |
| Aforo | Piso 1: 130 · Piso 2: 80 · Cowork 60 · Residencias 30 en 6 grupos de 5 |
| Equipos | 6 impresoras Ender 3, 2 Mars 4K, 1 cortadora láser, 9 máquinas de coser, 6 PC gaming |
| Salas de reuniones | Sala 1: 8 personas · Sala 2: 10 personas |
| Bloques de salas y gaming | 50 min con 10 min de pausa (50, 110, 170 min…) |
| Laboratorios | Tiempo declarado redondeado hacia arriba a horas completas; 30 min entre trabajos |
| Saldo de horas | 48 h al mes por laboratorio y sala gaming; se reinicia el día 1 y no se acumula; personal certificado +6 h |
| Reservas activas por persona | 3 |
| Confirmación en dos pasos | Activada: la reserva empieza al escanear el QR del espacio (desde 10 min antes) |
| Plazo para pasar por recepción tras «Terminar» | 5 minutos |
| Edades para registrarse | 4 a 95 años; menores de 18 con adulto responsable |
| Duración máxima de una reserva | 12 h |
| Cancelación sin perder horas | Hasta 15 minutos antes |
| Espera antes de liberar | 15 minutos (inasistencia: no se devuelven las horas) |
| Sala sin anfitrión | Se mantiene para los invitados |
| Certificaciones | Láser martes, resina miércoles, filamento jueves, textil viernes; 12:00, 90 min, 6 cupos, sin costo |
| Archivos | Hasta 4 GB; 3D: .stl .3mf .obj .ctb; láser: .svg .dxf .pdf .png .jpg; también .zip y .rar |
| Códigos por correo | Vencen en 15 minutos |

## 9. Ayuda, accesibilidad e idiomas

### 9.1 Ayuda dentro de la app

- Cada pantalla tiene el botón **?** arriba: explica en pocos pasos qué hacer ahí y ofrece un **Recorrido guiado** que resalta cada elemento.
- La primera vez que alguien abre el inicio (o el panel del equipo) aparece la invitación «¿Primera vez en el sistema?».
- **Ayuda y preguntas frecuentes** (desde Perfil o desde la ayuda de cada pantalla) reúne las respuestas con buscador. El personal tiene además «Ayuda para el personal», filtrada por su credencial.

!!fila{w=1.9} img/u-help.png|Ayuda de la pantalla. ;; img/u-tour.png|Recorrido guiado. ;; img/u-ayuda.png|Preguntas frecuentes con buscador.

### 9.2 Navegación con teclado

| Tecla | Qué hace |
|---|---|
| Tab / Mayús + Tab | Avanza o retrocede entre botones y campos. El primer Tab muestra **Saltar al contenido** |
| Enter o Espacio | Activa el botón o la opción con foco. Al cambiar de pantalla, el foco queda en su título |
| Esc | Cierra la ventana o el menú lateral abiertos, y el foco vuelve a donde estaba |
| Flechas (plano) | En el editor del plano, Tab llega a cada zona, Enter la selecciona, las flechas la mueven 10 px y Mayús + flechas cambian su tamaño |

En Configuración también se activan **texto grande** y **mayor contraste**, y el tema claro u oscuro.

### 9.3 Idiomas

La app de usuarios está en español, inglés y portugués, incluidas las ayudas, los recorridos, las preguntas frecuentes, los textos legales y las notificaciones. El idioma se elige en Configuración o en la pantalla de ingreso y queda guardado en la cuenta. Las pantallas del equipo están en español. Los nombres de espacios, eventos y observaciones aparecen tal como los escribe el equipo del Hub.

### 9.4 Problemas comunes

| Situación | Qué hacer |
|---|---|
| No llegó el código al correo | Revisar spam. Si persiste, recepción puede actualizar el correo y la persona entra con «Entrar con un código» |
| La persona olvidó la contraseña | Entrar con un código y crear una nueva en Configuración |
| La cámara no abre | Dar permiso de cámara al navegador o usar el lector USB o el RUT. La cámara requiere HTTPS |
| El lector USB no escribe | Hacer clic en el campo de código; el lector funciona como un teclado |
| Una reserva no aparece disponible | Revisar bloqueos de agenda, certificaciones en ese horario, saldo y el máximo de 3 reservas activas |
| Se cayó internet en recepción | Seguir escaneando: los registros se guardan y se envían al volver la conexión |
| La app dice «El sistema no está disponible» | El servidor del Hub está apagado o sin conexión: avisar al responsable técnico y tocar **Reintentar**. Para mostrar la app mientras tanto (por ejemplo, en un stand), **Probar la demostración** |
| La app se siente lenta | Reglas › Conexión con el servidor › **Medir la conexión** indica si la demora está en la red o en el servidor |
| Un menor quedó pendiente | El adulto debe aceptar desde su inicio. Desde el perfil del menor se puede pedir a otro adulto |
| Tocó «Terminar» pero su reserva sigue en curso | No pasó por recepción dentro del plazo. Debe tocar «Terminar» otra vez y acercarse al mesón, o recepción la termina con «Buscar reserva actual» |
| El QR de un espacio no funciona | Revisar que el cartel sea el último generado y que la persona tenga su entrada al Hub registrada. Si hace falta, escribir el código bajo el QR |
| Cerrar la sesión en un equipo prestado | Desde otro dispositivo: Perfil › «Cerrar sesión en mis otros dispositivos», o cambiar la contraseña |

## 10. Preguntas frecuentes

Las mismas preguntas están en la app, con buscador, en **Ayuda y preguntas frecuentes**. Las de usuarios también están impresas en inglés y portugués (`docs/faq-en.pdf` y `docs/faq-pt.pdf`).

### 10.1 Para las personas usuarias

**¿Cómo me registro en el Hub?**  
Toca «Crear cuenta», completa tus datos (RUT con guion, fecha de nacimiento, correo) y acepta las condiciones. Te llega un código al correo para activar la cuenta. Te registras una sola vez; también puedes hacerlo en recepción.

**¿Cómo entro y salgo del Hub?**  
Muestra el código QR de Inicio en recepción al entrar y al salir. Si no tienes el teléfono, recepción puede buscarte por RUT.

**Olvidé mi contraseña.**  
En la pantalla de ingreso toca «Entrar con un código», escribe tu correo, toca «Enviar código a mi correo» y usa el código que te llega (vence en 15 minutos). Luego cámbiala en Perfil › Configuración.

**¿Necesito reservar el cowork?**  
No. El cowork es de uso libre: entra con tu QR y usa un puesto disponible.

**¿Cómo inscribo a un menor de edad?**  
La persona menor crea su cuenta como cualquiera. Al poner su fecha de nacimiento, el sistema pide el ID o el RUT (o el QR) de un adulto con perfil en el Hub. Al adulto le llega un aviso en su Inicio y debe tocar «Sí, autorizo». Desde ese momento el perfil del menor queda activo.

**¿Qué significa ser adulto responsable?**  
Quien autoriza queda como responsable de la permanencia del menor en el Hub, incluidos accidentes, pérdida de equipamiento o mala conducta. Si no quieres asumirlo, toca «No».

**¿Hay una edad mínima?**  
Sí. El registro acepta personas de 4 a 95 años.

**¿Cómo hago una reserva?**  
Ve a Reservar, elige el tipo de espacio, el día y uno o varios bloques seguidos. Si vienes con otras personas, agrégalas con su ID o RUT. Toca «Confirmar reserva». La verás en Mis reservas y en Inicio.

**¿Cómo empiezo mi reserva?**  
Primero marca tu entrada al Hub en recepción. Luego, en Inicio, toca «Entrar a tu reserva» y escanea el QR que está en la entrada del espacio (o escribe el código que aparece bajo él). Puedes hacerlo desde 10 minutos antes. Si no confirmas dentro de 15 minutos, la reserva se libera. También puedes pedir en recepción que la inicien.

**¿Cómo termino mi reserva?**  
Toca «Terminar» bajo tu QR y acércate a recepción en los próximos 5 minutos para que escaneen tu QR. Así se descuenta el tiempo real y quedas en el cowork. Si no pasas por recepción a tiempo, tu reserva sigue en curso y te llega un aviso. Si te vas del Hub sin tocar «Terminar», tu reserva termina cuando registras tu salida.

**¿Cuántas reservas puedo tener?**  
Hasta 3 reservas activas a la vez. Las salas y la sala gaming se reservan en bloques de 50 minutos con 10 minutos de pausa.

**¿Cómo cancelo una reserva?**  
En Mis reservas toca «Cancelar reserva». Si cancelas con al menos 15 minutos de aviso, se te devuelven las horas.

**¿Qué pasa si llego tarde?**  
Tienes 15 minutos de tolerancia. Después la reserva se libera para otra persona y las horas no se devuelven.

**¿Cómo pido una certificación?**  
Ve a Reservar › Certificaciones, elige el laboratorio y toca «Inscribirme» en una sesión con cupos. Asiste a la sesión; el encargado registra el resultado y, si apruebas, ya puedes reservar ese laboratorio.

**La sesión dice «Llena» o la certificación dice «Sin cupos».**  
No quedan cupos en esa sesión: elige otra fecha. «Sin cupos» significa que todas las sesiones del periodo están llenas; consulta en recepción si se abren más.

**¿Cómo reservo un laboratorio?**  
Con la certificación aprobada, ve a Reservar › Laboratorios, sube el archivo de tu trabajo, indica cuánto dura y elige la hora. La reserva queda confirmada y el encargado revisa el archivo.

**¿Qué son mis horas del mes?**  
Cada laboratorio da un saldo de horas al mes por persona. Se reinicia el día 1 y no se acumula. Al terminar un trabajo se descuenta el tiempo real. Las ves en Perfil › Mis horas.

**Una máquina falla.**  
En tu reserva o en tu Historial toca «Reportar una falla». El aviso llega al encargado del laboratorio.

**¿Cómo descargo mi diploma?**  
En Perfil, en Certificaciones, toca «Descargar diploma» junto a la certificación. Se descarga en PDF.

**¿Cómo me inscribo en un evento?**  
Toca el banner en Inicio o ve a Reservar › Eventos y toca «Inscribirme». El día del evento marca tu asistencia desde Inicio.

**Los banners se mueven solos.**  
Pasan cada 5 segundos. Si deslizas uno o usas las flechas, se detienen. Con el botón de pausa puedes volver a activarlos.

**¿Tengo que ingresar cada vez?**  
No. Deja marcado «Mantener la sesión iniciada en este dispositivo». La sesión queda abierta hasta que toques «Cerrar sesión» o cambies tu contraseña.

**¿Qué hace el Hub con mis datos?**  
Los usa para registrar entradas y salidas, gestionar reservas y hacer estadísticas sin tu nombre ni tu RUT. No se comparten con terceros. En Perfil › Configuración › Privacidad y mis datos puedes pedir una copia o la eliminación de tus datos, o eliminar tu cuenta.

**Mi acceso dice «restringido».**  
Tienes una penalización vigente. En Inicio ves hasta cuándo y el motivo. Si crees que es un error, habla con recepción.

**Eliminé mi cuenta y quiero volver.**  
Crea una cuenta con tu mismo RUT. El sistema te ofrecerá restablecerla y te enviará un código al correo que tenía. Si ya no tienes ese correo, acércate a recepción con tu carnet.

**¿Por qué la app me pide completar mi perfil?**  
El Hub agregó preguntas obligatorias al formulario de registro. Respóndelas y toca «Guardar». Si tocas «Ahora no», se te pedirá de nuevo la próxima vez que entres.

**¿La app usa cookies o me rastrea?**  
No. La app no usa cookies, publicidad, analítica ni rastreo. Solo guarda en tu dispositivo la sesión, el idioma, la información pública del Hub para abrir más rápido y la fila de acciones sin conexión.

**No quiero recibir avisos por correo.**  
Toca el enlace «dejar de recibir avisos» al final de cualquier aviso, o desmarca «Avisos por correo» en Perfil › Configuración. Seguirás viendo los avisos en la app. Los códigos de acceso y los mensajes de tu cuenta llegan siempre.

**La app me pide aceptar los términos.**  
El Hub publicó o cambió sus Términos y condiciones y su Política de privacidad. Léelos, marca la casilla y toca «Guardar» para seguir.

**La app dice «Conectando con el Hub…» o «Cargando tus datos…».**  
La app está trayendo la información del servidor. Espera unos segundos. Si aparece «El sistema no está disponible», toca «Reintentar» o avisa en recepción. Mientras tanto puedes tocar «Probar la demostración» para conocer la app con datos de ejemplo; lo que hagas ahí no llega al Hub.

**¿Cómo entro a la oficina de pasantía?**  
Si administración te asignó una pasantía, verás en Inicio «Entrar en oficina de pasantía». Marca tu entrada al Hub en recepción, toca el botón y escanea el QR de la oficina. Al irte, toca «Salir de la oficina de pasantía».

**¿Cómo contacto al Hub?**  
El teléfono y el correo del Hub están al pie de cada pantalla, al final de la ayuda y en Perfil › Configuración › Contacto del Hub.

### 10.2 Para el personal del Hub

**¿Cómo registro una entrada o salida?** *(Recepción)*  
En Recepción y QR escanea el QR de la persona o escribe su RUT o ID. El sistema decide si es entrada o salida.

**¿Cómo inicio o termino la reserva de alguien?** *(Recepción)*  
Escanea su QR o escribe su RUT y toca «Buscar reserva actual»: verás sus reservas de hoy con los botones Iniciar y Terminar. Al iniciar, si no había marcado su entrada, se marca.

**Alguien escanea su QR después de «Terminar».** *(Recepción)*  
Si lo escaneas dentro del plazo (5 minutos), se registra el término a la hora en que tocó «Terminar» y queda en el cowork. Si el plazo ya venció, el escaneo cuenta como salida del Hub y cierra la reserva en ese momento. Si quiere quedarse en el cowork, usa «Buscar reserva actual» › Terminar.

**La persona no tiene perfil.** *(Recepción)*  
Toca «Registrar usuario nuevo». Si es menor, pide el ID o RUT del adulto responsable: debe autorizar desde su propio perfil.

**¿Puedo reservar por otra persona?** *(Recepción)*  
Sí: en Usuarios, abre su ficha y toca «Reserva asistida». La reserva queda a su nombre.

**La ficha dice «Perfil incompleto».** *(Recepción)*  
El formulario pide un dato que esa persona aún no responde. Se le pedirá cuando entre a la app; si no usa la app, complétalo con «Actualizar datos».

**Restablecer una cuenta eliminada.** *(Recepción)*  
Revisa su carnet. Al registrarla con su RUT, el sistema ofrece restablecer la cuenta con los datos nuevos; o en Usuarios abre su ficha y toca «Restablecer cuenta».

**¿Cómo reviso un archivo?** *(Encargados)*  
En Revisión de archivos descárgalo, revísalo y apruébalo, obsérvalo o recházalo con un motivo. Solo ves los archivos de tus laboratorios.

**¿Cómo califico una certificación?** *(Encargados)*  
En Certificaciones elige la sesión y marca a cada inscrito como aprobado, reprobado o ausente. Los aprobados ya pueden reservar.

**Una máquina quedó fuera de servicio.** *(Encargados)*  
En Espacios › equipos desactívala, y en Agenda bloquea las horas si hace falta. Las reservas afectadas se cancelan con aviso.

**¿Cómo defino el periodo de una certificación?** *(Encargados)*  
En Certificaciones › Configuración indica «Desde» y «Hasta». Elige el lugar de las sesiones y deja marcado «Bloquear ese lugar» para que nadie lo reserve a esa hora.

**¿Cómo bloqueo horas por feriado o mantención?** *(Administración y encargados)*  
En Agenda y bloqueos elige el espacio o «Todo el Hub» y el día, toca las horas, revisa «Horas bloqueadas:» y toca «Guardar cambios».

**¿Cómo publico un banner?** *(Administración)*  
En Eventos y banners crea el evento o aviso, sube la imagen (1200 × 400 px), escribe su texto alternativo y marca «Publicado». Ordena los banners con las flechas o por fecha.

**¿Por qué un banner está en amarillo?** *(Administración)*  
Ya terminó y no se muestra a los usuarios.

**Una persona pidió eliminar sus datos.** *(Administración)*  
En Usuarios, sin escribir nada en la búsqueda, ves las solicitudes pendientes. Abre la ficha y toca «Eliminar sus datos», o «Descartar solicitud» si se arrepintió.

**¿Cómo doy credenciales a un empleado?** *(Administración)*  
La persona primero crea su perfil de usuario. Luego en Empleados agrégala, marca sus credenciales y, si es encargado, sus laboratorios.

**¿Cómo aplico una penalización?** *(Administración y encargados)*  
En la ficha de la persona: «Restringir acceso» (administración) bloquea su entrada por un tiempo; «Penalizar horas» (encargados) descuenta horas de laboratorio. Ambas se pueden levantar o compensar.

**¿Cómo asigno una pasantía?** *(Administración)*  
En Reglas elige la oficina de pasantía con su aforo. Luego, en Usuarios, abre la ficha y toca «Asignar pasantía».

**¿Cómo creo un laboratorio?** *(Administración)*  
En Espacios crea el espacio, marca «Exige certificación» e indica el día y la hora de la sesión semanal: la certificación se crea sola.

**¿Dónde está el QR de cada espacio?** *(Administración y encargados)*  
En Espacios, abre el espacio: abajo está su QR con «Descargar cartel para imprimir». Si alguien lo copia o se daña, toca «Generar un QR nuevo». En Reglas indica la dirección pública de la app.

**¿Cómo comparo mejor los gráficos?** *(Administración y analistas)*  
En Datos, toca una variable para ocultarla; la escala se ajusta a las demás. «Mostrar todas» la vuelve a mostrar.

**¿Dónde cambio el teléfono y el correo de contacto del Hub?** *(Administración)*  
En Sistema › Reglas, tarjeta «Contacto del Hub». El teléfono que trae de ejemplo es inventado: reemplázalo por el real.

**¿Qué debo respaldar?** *(Administración)*  
La base de datos (pg_dump), la carpeta `uploads` y el archivo `.data-key`, juntos. Sin la clave no se pueden leer RUT, correos ni teléfonos.

## Anexo · Tareas del responsable técnico

Este anexo resume las tareas del servidor. Las instrucciones completas están en `LEEME.txt`, en la carpeta del proyecto.

### A.1 Iniciar y actualizar el servidor

- Para iniciar: doble clic en `iniciar-hub.bat` (o `npm start` en la carpeta del proyecto). La ventana debe quedar abierta.
- Para actualizar a una versión nueva: cerrar la ventana del servidor, reemplazar los archivos **sin borrar** `.env` ni `.data-key`, ejecutar `npm install` e iniciar de nuevo. La base se actualiza sola.
- Si aparece «puerto en uso», el servidor ya está abierto en otra ventana: cerrarla, o en PowerShell `netstat -ano | findstr :8080` y `taskkill /PID <número> /F`.

### A.2 Publicar el servidor con Tailscale Funnel

1. Instalar Tailscale en el computador del servidor e iniciar sesión.
2. En la consola de Tailscale, activar MagicDNS, los certificados HTTPS y Funnel.
3. Con el servidor iniciado, en una terminal: `tailscale funnel --bg 8080`.
4. Revisar con `tailscale funnel status` la dirección pública (por ejemplo `https://equipo.tailXXXX.ts.net`) y escribirla en `config.web.js` para que la app de GitHub Pages se conecte a ella.
5. Para dejar de publicar: `tailscale funnel --https=443 off` (o `tailscale funnel reset`).

### A.3 Correo

En Reglas › Correo y cuentas, poner la cuenta de Gmail o Google Workspace que enviará los avisos. En `.env`, poner `SMTP_PASS` con una contraseña de aplicación de esa cuenta (Cuenta de Google › Seguridad › Contraseñas de aplicaciones). Sin `SMTP_PASS` los correos quedan guardados sin enviarse. Para el enlace de baja, indicar en Reglas la dirección pública de la app.

### A.4 Respaldos y base de datos

- Respaldo diario: `pg_dump -U hub -d hub -F c -f respaldo-AAAA-MM-DD.dump`, más la carpeta `uploads` y el archivo `.data-key`.
- Base de demostración desde cero: `npm run db:init -- --demo --reset`.
- Base limpia para operar (sin personas de ejemplo; cuenta de administración con `ADMIN_EMAIL` y `ADMIN_PASSWORD` del `.env`): `npm run db:init -- --clean --reset`.

>! Nunca borres `.data-key`: sin ese archivo no se pueden leer los datos cifrados de la base.

### A.5 Buscadores

Para que Google indexe la página: agregar la propiedad en Google Search Console con la dirección de la app, verificarla con la etiqueta HTML (el código va en `seo.config.json`, luego `npm run build` y subir los cambios), enviar `sitemap.xml` y pedir la indexación.
