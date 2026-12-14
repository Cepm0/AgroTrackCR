# Backlog del producto · AgroTrack CR

Backlog gestionado como Issues en GitHub (Acta §17), con la etiqueta `historia`. Las historias HU-01 a HU-12 vienen del Primer Entregable (Tabla 1) y se trazan con la Tabla 4 del Acta (RF-01 a RF-06, RNF-02). HU-13 a HU-15 provienen de CC-02. **Las estimaciones en puntos son simuladas**; los casos de prueba y los commits son reales.

## 1. Resumen

| ID | Historia | Prioridad | Estimación (pts, simulada) | Dependencias | Requisito | Estado | Issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HU-01 | Registrar perfil del productor | Alta | 2 | HU-11 | RF-01 | Completada (`3f3b986`) | #3 |
| HU-02 | Registrar la finca | Alta | 3 | HU-01 | RF-01 | Completada (`3f3b986`) | #4 |
| HU-03 | Crear lotes con identificador único | Alta | 3 | HU-02 | RF-02 | Completada (`3f3b986`) | #5 |
| HU-04 | Consultar y actualizar lotes | Alta | 3 | HU-03 | RF-02 | Completada (`3f3b986`) | #6 |
| HU-05 | Registrar cosechas | Alta | 5 | HU-03 | RF-03 | Completada (`3f3b986`) | #7 |
| HU-06 | Registrar aplicación de insumos | Alta | 3 | HU-03 | RF-03 | Completada (`3f3b986`) | #8 |
| HU-07 | Registrar otras actividades agrícolas | Media | 2 | HU-03 | RF-03 | Completada (`3f3b986`) | #9 |
| HU-08 | Consultar el historial cronológico | Alta | 3 | HU-05, HU-06, HU-07 | RF-04 | Completada (`3f3b986`) | #10 |
| HU-09 | Generar reporte de trazabilidad | Alta | 5 | HU-08 | RF-05 | Completada (`3f3b986`) | #11 |
| HU-10 | Descargar el reporte | Media | 2 | HU-09 | RF-05 | Completada (`3f3b986`) | #12 |
| HU-11 | Iniciar sesión de forma segura | Alta | 8 | — | RF-06, RNF-02 | Completada (`3f3b986`) | #13 |
| HU-12 | Acceder solo a mis registros | Alta | 5 | HU-11 | RF-06, RNF-02 | Completada (`3f3b986`) | #14 |
| HU-13 | Registrar los animales de la finca | Media | 5 | HU-02 | Ampliación CC-02 (fuera de la Tabla 4) | Completada (`6ec1e37`) | #15 |
| HU-14 | Anotar eventos sanitarios y de manejo | Media | 5 | HU-13 | Ampliación CC-02 (fuera de la Tabla 4) | Completada (`6ec1e37`) | #16 |
| HU-15 | Descargar el historial de un animal | Media | 3 | HU-14 | Ampliación CC-02 (fuera de la Tabla 4) | Completada (`6ec1e37`) | #17 |

Total: 15 historias · 10 de prioridad alta · 5 de prioridad media · 57 puntos (simulados).

## 2. Historias y criterios de aceptación

### HU-01 · Registrar perfil del productor (#3)

**Historia.** Como productor de la APIV, quiero registrar mi perfil, para identificarme dentro de la plataforma.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 2 puntos · _estimación simulada_ |
| Dependencias | HU-11 |
| Requisito | RF-01 |
| Casos de prueba | IT-PERF-01, IT-PERF-02, IT-PERF-03; navegador: flujo del productor (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que el productor inició sesión, **cuando** guarda en *Mi perfil* su nombre, finca, ubicación y un área mayor que cero, **entonces** el sistema almacena los datos, `GET /api/me` los devuelve y la interfaz muestra una confirmación.  
_Verificación:_ IT-PERF-01; navegador: flujo del productor

**Alternativo.** **Dado** que el productor inició sesión, **cuando** guarda el perfil sin teléfono, **entonces** el perfil se guarda igual, porque el teléfono es opcional.  
_Verificación:_ IT-PERF-02

**Error.** **Dado** que el productor inició sesión, **cuando** deja el nombre vacío o indica un área de 0, negativa o mayor que 100 000, **entonces** el sistema responde 400 "Completa nombre, finca, ubicación y un área válida mayor que cero." y no guarda nada.  
_Verificación:_ IT-PERF-03

### HU-02 · Registrar la finca (#4)

**Historia.** Como productor de la APIV, quiero registrar la información de mi finca, para asociar mis actividades agrícolas a una unidad productiva.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-01 |
| Requisito | RF-01 |
| Casos de prueba | IT-PERF-01 a 03, IT-LOTE-01 (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que el productor inició sesión, **cuando** registra la finca con nombre, ubicación y área, **entonces** el sistema guarda la finca dentro de su perfil y la usa en sus lotes y reportes.  
_Verificación:_ IT-PERF-01; IT-REP-01

**Alternativo.** **Dado** que el productor todavía no registró su finca, **cuando** intenta crear un lote, **entonces** el sistema responde 400 "Registra primero tu finca en Mi perfil." y no crea el lote.  
_Verificación:_ IT-LOTE-01

**Error.** **Dado** que el productor inició sesión, **cuando** registra la finca con un teléfono no válido (por ejemplo, `123`), **entonces** el sistema responde 400 "El teléfono no es válido." y no guarda la finca.  
_Verificación:_ IT-PERF-03

### HU-03 · Crear lotes con identificador único (#5)

**Historia.** Como productor de la APIV, quiero crear lotes con identificadores únicos, para organizar y dar seguimiento a mi producción agrícola.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-02 |
| Requisito | RF-02 |
| Casos de prueba | IT-LOTE-02, 03, 04, 05, 09 (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que el productor tiene su finca registrada, **cuando** crea un lote con nombre, cultivo, área, fecha de inicio y estado, **entonces** el sistema responde 201 y genera un identificador único con formato `AT-XXXXXXXX`.  
_Verificación:_ IT-LOTE-02

**Alternativo.** **Dado** que el productor tiene su finca registrada, **cuando** envía un identificador propio o usa la fecha de hoy como inicio, **entonces** el sistema ignora el identificador enviado y genera el suyo; la fecha de hoy se acepta como valor límite.  
_Verificación:_ IT-LOTE-03, IT-LOTE-05

**Error.** **Dado** que el productor tiene su finca registrada, **cuando** indica un área de 0 o negativa, una fecha futura o un estado no permitido, **entonces** el sistema responde 400 "Revisa los campos: área positiva y fecha válida que no sea futura." y no crea el lote.  
_Verificación:_ IT-LOTE-04

### HU-04 · Consultar y actualizar lotes (#6)

**Historia.** Como productor de la APIV, quiero consultar y actualizar los datos de mis lotes, para mantener organizada la información de mi producción.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-03 |
| Requisito | RF-02 |
| Casos de prueba | IT-LOTE-06, 07, 08; navegador: búsqueda sin coincidencias (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que existe un lote del productor, **cuando** modifica sus datos permitidos y guarda, **entonces** el sistema guarda los cambios y conserva el mismo identificador.  
_Verificación:_ IT-LOTE-06

**Alternativo.** **Dado** que el productor tiene lotes registrados, **cuando** busca un texto que no coincide con ninguno, **entonces** la interfaz muestra "No hay coincidencias".  
_Verificación:_ navegador: demo privada con ejemplos y búsqueda sin coincidencias

**Error.** **Dado** que el lote ya tiene eventos registrados, **cuando** intenta mover la fecha de inicio a un día posterior al primer evento, o edita un lote que no existe, **entonces** el sistema responde 400 "La fecha de inicio no puede ser posterior a los eventos registrados." o 404 "Lote no encontrado.".  
_Verificación:_ IT-LOTE-08, IT-LOTE-07

### HU-05 · Registrar cosechas (#7)

**Historia.** Como productor de la APIV, quiero registrar las cosechas realizadas, para conservar un historial de fechas y cantidades recolectadas.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 5 puntos · _estimación simulada_ |
| Dependencias | HU-03 |
| Requisito | RF-03 |
| Casos de prueba | UT-01, UT-02, UT-03; IT-EVT-01 a 07; navegador: cosecha (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que existe un lote del productor, **cuando** registra una cosecha con fecha válida, cantidad positiva y unidad (`kg`, `g`, `L`, `mL` o `unidades`), **entonces** el sistema responde 201, guarda el evento y lo relaciona con el lote.  
_Verificación:_ IT-EVT-01; UT-01

**Alternativo.** **Dado** que existe un lote del productor, **cuando** registra la cosecha el mismo día de inicio del lote o el día de hoy (hora de Costa Rica), **entonces** el sistema la acepta (valores límite).  
_Verificación:_ IT-EVT-05; UT-03

**Error.** **Dado** que existe un lote del productor, **cuando** indica una cantidad de 0 o negativa, una unidad no permitida o una fecha futura o anterior al inicio del lote, **entonces** el sistema responde 400 con el motivo (por ejemplo, "La cantidad debe ser positiva y tener una unidad válida.") y no guarda el evento.  
_Verificación:_ IT-EVT-02, 03, 04; UT-01, UT-02

### HU-06 · Registrar aplicación de insumos (#8)

**Historia.** Como productor de la APIV, quiero registrar las aplicaciones de insumos agrícolas, para documentar las prácticas utilizadas en mis cultivos.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-03 |
| Requisito | RF-03 |
| Casos de prueba | IT-EVT-08, IT-EVT-09 (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que existe un lote del productor, **cuando** registra un insumo con fecha, nombre del insumo y cantidad aplicada, **entonces** el sistema guarda la fecha, el insumo y la cantidad.  
_Verificación:_ IT-EVT-09

**Alternativo.** **Dado** que existe un lote del productor, **cuando** registra el insumo en litros (`L`) en lugar de kilogramos, **entonces** el sistema lo acepta con esa unidad.  
_Verificación:_ **caso nuevo propuesto: IT-EVT-11**

**Error.** **Dado** que existe un lote del productor, **cuando** registra un insumo sin indicar su nombre, **entonces** el sistema responde 400 "Indica el insumo utilizado." y no guarda el evento.  
_Verificación:_ IT-EVT-08

### HU-07 · Registrar otras actividades agrícolas (#9)

**Historia.** Como productor de la APIV, quiero registrar otras actividades agrícolas, para mantener un seguimiento completo de las labores realizadas en cada lote.

| Campo | Valor |
| --- | --- |
| Prioridad | Media (Acta §17) |
| Estimación | 2 puntos · _estimación simulada_ |
| Dependencias | HU-03 |
| Requisito | RF-03 |
| Casos de prueba | IT-EVT-06, IT-EVT-10, IT-HIST-01 (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que existe un lote del productor, **cuando** registra una actividad con fecha y descripción, **entonces** el sistema la guarda sin cantidad y la incorpora al historial del lote.  
_Verificación:_ IT-EVT-10

**Alternativo.** **Dado** que el lote ya tiene cosechas e insumos, **cuando** registra una actividad con una fecha intermedia, **entonces** la actividad aparece en el historial en el lugar que le corresponde por fecha.  
_Verificación:_ IT-HIST-01

**Error.** **Dado** que existe un lote del productor, **cuando** registra un tipo de evento desconocido o una actividad sin descripción, **entonces** el sistema responde 400 "Revisa el tipo, la descripción y la fecha (desde el inicio del lote hasta hoy).".  
_Verificación:_ IT-EVT-06

### HU-08 · Consultar el historial cronológico (#10)

**Historia.** Como productor de la APIV, quiero consultar el historial cronológico de un lote, para conocer las actividades realizadas durante su proceso productivo.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-05, HU-06, HU-07 |
| Requisito | RF-04 |
| Casos de prueba | IT-HIST-01; IT-SEG-01; guion manual paso 5 (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que un lote tiene eventos registrados, **cuando** el productor consulta el historial, **entonces** el sistema muestra los eventos del más reciente al más antiguo (refinado en CC-04).  
_Verificación:_ IT-HIST-01

**Alternativo.** **Dado** que el productor tiene varios lotes y tipos de evento, **cuando** filtra el historial por lote y por tipo, **entonces** la interfaz muestra solo los eventos que cumplen el filtro.  
_Verificación:_ guion de aceptación manual, paso 5 (`PRUEBAS.md` §6); **caso nuevo propuesto de Playwright**

**Error.** **Dado** que otro productor tiene eventos registrados, **cuando** el productor consulta su historial, **entonces** no aparece ningún evento ajeno.  
_Verificación:_ IT-SEG-01

### HU-09 · Generar reporte de trazabilidad (#11)

**Historia.** Como productor de la APIV, quiero generar un reporte de trazabilidad, para presentar información sobre el origen y manejo de mis productos a posibles compradores.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 5 puntos · _estimación simulada_ |
| Dependencias | HU-08 |
| Requisito | RF-05 |
| Casos de prueba | IT-REP-01, 02, 03; IT-SEG-02; navegador: generar reporte (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que un lote tiene eventos registrados, **cuando** el productor genera su reporte, **entonces** el sistema presenta lote, productor, finca y eventos del más antiguo al más reciente.  
_Verificación:_ IT-REP-01; navegador: flujo del productor

**Alternativo.** **Dado** que un lote no tiene eventos, **cuando** el productor genera su reporte, **entonces** el reporte se genera con los datos del lote y el historial vacío.  
_Verificación:_ IT-REP-02

**Error.** **Dado** que el lote no existe o pertenece a otro productor, **cuando** el productor pide su reporte, **entonces** el sistema responde 404 "Lote no encontrado." sin revelar si existe.  
_Verificación:_ IT-REP-03, IT-SEG-02

### HU-10 · Descargar el reporte (#12)

**Historia.** Como productor de la APIV, quiero descargar los reportes de trazabilidad, para conservarlos o compartirlos con terceros.

| Campo | Valor |
| --- | --- |
| Prioridad | Media (Acta §17) |
| Estimación | 2 puntos · _estimación simulada_ |
| Dependencias | HU-09 |
| Requisito | RF-05 |
| Casos de prueba | navegador: descarga `.txt` y comprobación de su contenido (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que se generó el reporte de un lote, **cuando** el productor pulsa *Descargar .txt*, **entonces** el navegador descarga un archivo de texto UTF-8 legible con la finca, el cultivo, las cantidades y las fechas (refinado en CC-04: `.txt`, no PDF).  
_Verificación:_ navegador: productor: registro, finca, lote, cosecha, reporte…

**Alternativo.** **Dado** que se generó el reporte de un lote sin eventos, **cuando** el productor lo descarga, **entonces** el archivo se descarga con los datos del lote y sin eventos.  
_Verificación:_ **caso nuevo propuesto de Playwright**

**Error.** **Dado** que la sesión del productor venció, **cuando** intenta obtener el reporte, **entonces** el sistema responde 401 "Inicia sesión para continuar." y no entrega datos.  
_Verificación:_ **caso nuevo propuesto: agregar `GET /api/lots/:id/report` a IT-SEG-04**

### HU-11 · Iniciar sesión de forma segura (#13)

**Historia.** Como productor de la APIV, quiero iniciar sesión de forma segura, para proteger mi información y acceder a mis registros agrícolas.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 8 puntos · _estimación simulada_ |
| Dependencias | Ninguna |
| Requisito | RF-06, RNF-02 |
| Casos de prueba | IT-AUTH-01 a 10; IT-DEP-01 a 03; navegador: registro y cierre de sesión (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que el productor tiene una cuenta registrada, **cuando** ingresa su correo y contraseña correctos, **entonces** el sistema permite el acceso y crea una cookie de sesión HttpOnly, SameSite=Lax, válida por 24 h; la contraseña se guarda derivada con scrypt y sal.  
_Verificación:_ IT-AUTH-01, 02, 05

**Alternativo.** **Dado** que el productor tiene una sesión abierta, **cuando** cierra la sesión o pasan más de 24 h, **entonces** el token deja de dar acceso y se le pide iniciar sesión de nuevo.  
_Verificación:_ IT-AUTH-07, IT-AUTH-08

**Error.** **Dado** que el productor tiene una cuenta registrada, **cuando** ingresa una contraseña incorrecta, **entonces** el sistema responde 401 "Correo o contraseña incorrectos."; tras 20 intentos fallidos bloquea el acceso 15 minutos con 429.  
_Verificación:_ IT-AUTH-05, IT-AUTH-09

### HU-12 · Acceder solo a mis registros (#14)

**Historia.** Como productor de la APIV, quiero acceder únicamente a mis registros, para garantizar la privacidad y seguridad de mi información.

| Campo | Valor |
| --- | --- |
| Prioridad | Alta (Acta §17) |
| Estimación | 5 puntos · _estimación simulada_ |
| Dependencias | HU-11 |
| Requisito | RF-06, RNF-02 |
| Casos de prueba | IT-SEG-01, 02, 03; navegador: `security.spec.js` (`docs/PRUEBAS.md` §5) |
| Origen | Primer Entregable, Tabla 1; criterio original en la Tabla 2 |

### Criterios de aceptación

**Exitoso.** **Dado** que dos productores tienen lotes, eventos y animales, **cuando** uno de ellos consulta sus listados, **entonces** solo ve sus propios registros.  
_Verificación:_ IT-SEG-01

**Alternativo.** **Dado** que un productor intenta modificar el lote o registrar eventos en el lote de otro, **cuando** envía la petición con el identificador ajeno, **entonces** los datos del dueño no cambian.  
_Verificación:_ IT-SEG-03

**Error.** **Dado** que un productor conoce el identificador del lote o animal de otro, **cuando** intenta consultarlo, editarlo o pedir su reporte, **entonces** el sistema responde 404, sin revelar que el registro existe.  
_Verificación:_ IT-SEG-02; navegador: HU-12

### HU-13 · Registrar los animales de la finca (#15)

**Historia.** Como productor de la APIV, quiero registrar los animales de mi finca, para identificarlos.

| Campo | Valor |
| --- | --- |
| Prioridad | Media (propuesta en CC-02) |
| Estimación | 5 puntos · _estimación simulada_ |
| Dependencias | HU-02 |
| Requisito | Ampliación CC-02 (fuera de la Tabla 4) |
| Casos de prueba | IT-AN-01 a 05; navegador: animales (`docs/PRUEBAS.md` §5) |
| Origen | Control de cambios CC-02 (ampliación de animales) |

### Criterios de aceptación

**Exitoso.** **Dado** que el productor tiene su finca registrada, **cuando** registra un animal con nombre, identificación, especie, sexo, ingreso y estado, **entonces** el sistema lo guarda con la identificación normalizada en mayúsculas y permite editarlo.  
_Verificación:_ IT-AN-02, IT-AN-04

**Alternativo.** **Dado** que dos productores distintos, **cuando** registran un animal con la misma identificación, **entonces** ambos se guardan: la identificación es única solo por productor.  
_Verificación:_ IT-AN-03

**Error.** **Dado** que el productor no tiene finca, o ya tiene un animal con esa identificación, **cuando** intenta registrar el animal, **entonces** el sistema lo rechaza (finca obligatoria; identificación duplicada; datos inválidos).  
_Verificación:_ IT-AN-01, IT-AN-03, IT-AN-05

### HU-14 · Anotar eventos sanitarios y de manejo (#16)

**Historia.** Como productor de la APIV, quiero anotar los eventos sanitarios y de manejo de cada animal, para consultar su historial.

| Campo | Valor |
| --- | --- |
| Prioridad | Media (propuesta en CC-02) |
| Estimación | 5 puntos · _estimación simulada_ |
| Dependencias | HU-13 |
| Requisito | Ampliación CC-02 (fuera de la Tabla 4) |
| Casos de prueba | IT-AN-06 a 09; navegador: animales (`docs/PRUEBAS.md` §5) |
| Origen | Control de cambios CC-02 (ampliación de animales) |

### Criterios de aceptación

**Exitoso.** **Dado** que existe un animal del productor, **cuando** registra una vacunación o revisión veterinaria con fecha y descripción, **entonces** el evento aparece en el historial del animal, ordenado por fecha.  
_Verificación:_ IT-AN-07

**Alternativo.** **Dado** que existe un animal con peso de referencia, **cuando** registra un evento con un peso observado, **entonces** el evento guarda su peso y la ficha conserva el peso de referencia.  
_Verificación:_ IT-AN-09

**Error.** **Dado** que existe un animal con eventos, **cuando** registra un evento inválido o anterior al ingreso, o mueve el ingreso después de los eventos, **entonces** el sistema responde 400 y no guarda el cambio.  
_Verificación:_ IT-AN-06, IT-AN-08

### HU-15 · Descargar el historial de un animal (#17)

**Historia.** Como productor de la APIV, quiero descargar el historial de un animal, para conservarlo o mostrarlo a un veterinario o comprador.

| Campo | Valor |
| --- | --- |
| Prioridad | Media (propuesta en CC-02) |
| Estimación | 3 puntos · _estimación simulada_ |
| Dependencias | HU-14 |
| Requisito | Ampliación CC-02 (fuera de la Tabla 4) |
| Casos de prueba | IT-AN-07; IT-SEG-02; navegador: animales (`docs/PRUEBAS.md` §5) |
| Origen | Control de cambios CC-02 (ampliación de animales) |

### Criterios de aceptación

**Exitoso.** **Dado** que un animal tiene eventos, **cuando** el productor pulsa *Descargar reporte* en su ficha, **entonces** se descarga un `.txt` con la ficha y el historial en orden cronológico.  
_Verificación:_ IT-AN-07; navegador: animal registration… report and persistence

**Alternativo.** **Dado** que un animal no tiene eventos, **cuando** el productor descarga su reporte, **entonces** el archivo indica "Sin eventos registrados.".  
_Verificación:_ **caso nuevo propuesto de Playwright**

**Error.** **Dado** que el animal pertenece a otro productor, **cuando** se pide su reporte, **entonces** el sistema responde 404.  
_Verificación:_ IT-SEG-02 (`GET /api/animals/:animal/report`)

## 3. Refinamientos respecto del Primer Entregable

| Refinamiento | Historias | Origen |
| --- | --- | --- |
| Se agregaron 2 escenarios por historia (alternativo y de error) al criterio único del Primer Entregable (Tabla 2), que pasa a ser el escenario exitoso | HU-01 a HU-12 | Refinamiento del backlog, 13/12/2026 |
| El historial en pantalla ordena del más reciente al más antiguo; el reporte, del más antiguo al más reciente | HU-08 | CC-04 |
| La descarga es un archivo de texto `.txt` UTF-8, no PDF ni certificación oficial | HU-10 | CC-04 |
| La finca es obligatoria antes de registrar lotes y animales | HU-02 | CC-04 |
| Historias nuevas del módulo de animales | HU-13, HU-14, HU-15 | CC-02 |

Los escenarios marcados como **caso nuevo propuesto** (HU-06, HU-08, HU-10, HU-15) todavía no tienen una prueba automatizada que los verifique.
