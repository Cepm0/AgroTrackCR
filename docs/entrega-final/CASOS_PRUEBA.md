# Casos de prueba · AgroTrack CR

Casos con los campos del curso (§15). Los resultados obtenidos y la fecha vienen de la ejecución real del 13/12/2026 en la rama `qa/backlog-issues` (Windows 11, Node.js 22.22): `npm test` → Vitest **153/153**; `npm run test:e2e` → Playwright **4/5** (el fallo es DEF-07, ya corregido en su rama; en CI, ejecución 49191025563, Playwright pasó 5/5). Responsables según la matriz RACI: integración y seguridad → Andrew González Thorpe; sistema → Valery Barquero Noguera.

El catálogo completo de casos y la matriz de trazabilidad están en [PRUEBAS.md](../PRUEBAS.md) §4 y §5; las historias, en [BACKLOG.md](BACKLOG.md).

## 1. Resumen

| ID | Nivel | Historia / requisito | Objetivo | Estado | Responsable |
| --- | --- | --- | --- | --- | --- |
| IT-PERF-01 | Integración | HU-01, HU-02 (#3, #4) | Guardar perfil y finca y recuperarlos | ✅ Aprobado | Andrew |
| IT-PERF-03 | Integración | HU-01 (#3) | Rechazar perfiles inválidos | ✅ Aprobado | Andrew |
| IT-LOTE-02 | Integración | HU-03 (#5) | Generar identificadores únicos de lote | ✅ Aprobado | Andrew |
| IT-LOTE-06 | Integración | HU-04 (#6) | Consultar y actualizar un lote conservando su identificador | ✅ Aprobado | Andrew |
| IT-EVT-01 | Integración | HU-05 (#7) | Registrar una cosecha válida | ✅ Aprobado | Andrew |
| IT-EVT-09 | Integración | HU-06 (#8) | Registrar la aplicación de un insumo | ✅ Aprobado | Andrew |
| IT-EVT-10 | Integración | HU-07 (#9) | Registrar otra actividad agrícola | ✅ Aprobado | Andrew |
| IT-HIST-01 | Integración | HU-08 (#10) | Mostrar el historial en orden cronológico | ✅ Aprobado | Andrew |
| IT-REP-01 | Integración | HU-09 (#11) | Generar el reporte de trazabilidad | ✅ Aprobado | Andrew |
| IT-AUTH-05 | Integración | HU-11 (#13) | Aceptar credenciales correctas y rechazar las incorrectas | ✅ Aprobado | Andrew |
| IT-SEG-01 | Seguridad | HU-12 (#14) | Aislar los listados de cada productor | ✅ Aprobado | Andrew |
| IT-SEG-02 | Seguridad | HU-12, HU-09 (#14, #11) | No revelar recursos de otro productor | ✅ Aprobado | Andrew |
| IT-SEG-03 | Seguridad | HU-12 (#14) | Impedir que el intruso modifique datos ajenos | ✅ Aprobado | Andrew |
| IT-DEP-01 | Seguridad | RNF-02 · DEF-03 (#26) | Documentar el rechazo previo detrás de un proxy HTTPS | ✅ Aprobado | Andrew |
| IT-DEP-02 | Seguridad | RNF-02 · DEF-03 (#26) | Permitir el registro detrás de un proxy HTTPS | ✅ Aprobado | Andrew |
| IT-DEP-03 | Seguridad | RNF-02 · DEF-03 (#26) | Mantener el control de origen con el proxy | ✅ Aprobado | Andrew |
| IT-DEP-04 | Seguridad | RNF-02 · OBS-02 (#27) | Responder 404 JSON en rutas /api inexistentes | ✅ Aprobado | Andrew |
| IT-DEP-05 | Seguridad | RNF-02 · OBS-02 (#27) | Mantener 401 sin sesión en rutas /api inexistentes | ✅ Aprobado | Andrew |
| SIS-01 | Sistema | HU-01 a HU-05, HU-09 a HU-11 (#3 a #7, #11 a #13) | Recorrer el flujo completo del productor en el navegador | ✅ Aprobado | Valery |
| SIS-02 | Sistema | HU-04 (#6) | Explorar la demo privada y la búsqueda sin coincidencias | ✅ Aprobado | Valery |
| SIS-03 | Sistema | RNF-02 | Confirmar que la base de datos no se descarga | ❌ Fallido | Valery |
| SIS-04 | Sistema | HU-13 a HU-15 (#15 a #17) | Recorrer el módulo de animales | ✅ Aprobado | Valery |
| SIS-05 | Sistema | HU-12 (#14) | Comprobar en el navegador que un productor no ve lotes ajenos | ✅ Aprobado | Valery |

Total: 23 casos · 22 aprobados · 1 fallido(s). Cubren HU-01 a HU-15, IT-DEP-01 a 05, IT-SEG-01 a 03 y las 5 pruebas de Playwright.

## 2. Casos de integración (HU-01 a HU-12)

### IT-PERF-01 · Guardar perfil y finca y recuperarlos

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-01, HU-02 (#3, #4) |
| Objetivo | Guardar perfil y finca y recuperarlos |
| Precondiciones | Productor registrado con sesión, sin perfil |
| Datos de prueba | `PROFILE`: Productor Uno, Finca El Sol, Heredia, 4 ha, 8888 8888 |
| Pasos | 1. `PUT /api/profile` con los datos.<br>2. `GET /api/me`. |
| Resultado esperado | 200; `/api/me` devuelve el mismo perfil y la misma finca |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/profile-lots.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-PERF-03 · Rechazar perfiles inválidos

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-01 (#3) |
| Objetivo | Rechazar perfiles inválidos |
| Precondiciones | Productor con sesión, sin perfil |
| Datos de prueba | 9 variantes: área −1, 0, `abc`, 100001; finca vacía; ubicación en blanco; nombre vacío; teléfono `123` y `abc-defg-hij` |
| Pasos | 1. `PUT /api/profile` con cada variante.<br>2. `GET /api/me`. |
| Resultado esperado | 400 en cada variante; el perfil sigue vacío |
| Resultado obtenido | 9 de 9 ejecución(es) aprobada(s) (caso parametrizado) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/profile-lots.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-LOTE-02 · Generar identificadores únicos de lote

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-03 (#5) |
| Objetivo | Generar identificadores únicos de lote |
| Precondiciones | Productor con finca |
| Datos de prueba | `LOT`: Lote La Paz, Café, 1,5 ha, 2026-09-01, En producción (dos veces) |
| Pasos | 1. `POST /api/lots` dos veces. |
| Resultado esperado | 201; identificadores con formato `AT-XXXXXXXX` y distintos |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/profile-lots.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-LOTE-06 · Consultar y actualizar un lote conservando su identificador

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-04 (#6) |
| Objetivo | Consultar y actualizar un lote conservando su identificador |
| Precondiciones | Lote creado |
| Datos de prueba | Nuevo nombre y estado del lote |
| Pasos | 1. `PUT /api/lots/:id`.<br>2. `GET /api/lots`. |
| Resultado esperado | Cambios guardados; el identificador no cambia |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/profile-lots.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-EVT-01 · Registrar una cosecha válida

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-05 (#7) |
| Objetivo | Registrar una cosecha válida |
| Precondiciones | Lote creado (inicio 2026-09-01) |
| Datos de prueba | `HARVEST`: 2026-10-01, 125 kg, "Recolección de café maduro" |
| Pasos | 1. `POST /api/lots/:id/events`.<br>2. `GET /api/events`. |
| Resultado esperado | 201; el evento queda asociado al lote |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/events-reports.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-EVT-09 · Registrar la aplicación de un insumo

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-06 (#8) |
| Objetivo | Registrar la aplicación de un insumo |
| Precondiciones | Lote creado |
| Datos de prueba | Insumo, 2026-09-15, " Abono orgánico " (con espacios), 20 kg |
| Pasos | 1. `POST /api/lots/:id/events`. |
| Resultado esperado | 201; se guardan la fecha, el insumo sin espacios sobrantes y la cantidad numérica 20 |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/events-reports.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-EVT-10 · Registrar otra actividad agrícola

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-07 (#9) |
| Objetivo | Registrar otra actividad agrícola |
| Precondiciones | Lote creado |
| Datos de prueba | Actividad, 2026-09-10, "Poda"; se envía también 5 kg |
| Pasos | 1. `POST /api/lots/:id/events`. |
| Resultado esperado | 201; la actividad se guarda sin cantidad |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/events-reports.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-HIST-01 · Mostrar el historial en orden cronológico

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-08 (#10) |
| Objetivo | Mostrar el historial en orden cronológico |
| Precondiciones | Lote con varios eventos de fechas distintas |
| Datos de prueba | Cosecha 2026-10-01, insumo 2026-09-15, actividad 2026-09-10 |
| Pasos | 1. `GET /api/events`. |
| Resultado esperado | Eventos del más reciente al más antiguo (CC-04) |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/events-reports.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-REP-01 · Generar el reporte de trazabilidad

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-09 (#11) |
| Objetivo | Generar el reporte de trazabilidad |
| Precondiciones | Lote con eventos |
| Datos de prueba | `LOT` + `HARVEST` + otros eventos |
| Pasos | 1. `GET /api/lots/:id/report`. |
| Resultado esperado | Lote, productor, finca y eventos del más antiguo al más reciente |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/events-reports.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-AUTH-05 · Aceptar credenciales correctas y rechazar las incorrectas

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-11 (#13) |
| Objetivo | Aceptar credenciales correctas y rechazar las incorrectas |
| Precondiciones | Cuenta registrada |
| Datos de prueba | Correo de prueba; contraseña correcta e incorrecta |
| Pasos | 1. `POST /api/auth/login` con la contraseña correcta.<br>2. Repetir con una incorrecta. |
| Resultado esperado | 200 con cookie de sesión; luego 401 "Correo o contraseña incorrectos." |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/auth.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

## 3. Casos de seguridad y despliegue

### IT-SEG-01 · Aislar los listados de cada productor

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-12 (#14) |
| Objetivo | Aislar los listados de cada productor |
| Precondiciones | Dos productores; el dueño tiene lote, evento y animal |
| Datos de prueba | Agente "owner" y agente "intruder" |
| Pasos | 1. El intruso pide `GET /api/lots`, `/api/events` y `/api/animals`. |
| Resultado esperado | Las tres listas vienen vacías |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/security.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-SEG-02 · No revelar recursos de otro productor

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-12, HU-09 (#14, #11) |
| Objetivo | No revelar recursos de otro productor |
| Precondiciones | Dos productores; el dueño tiene lote y animal |
| Datos de prueba | 7 rutas: reporte, edición y eventos de lote y animal |
| Pasos | 1. El intruso llama cada ruta con el identificador ajeno. |
| Resultado esperado | 404 en todas, sin revelar que el recurso existe |
| Resultado obtenido | 7 de 7 ejecución(es) aprobada(s) (caso parametrizado) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/security.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-SEG-03 · Impedir que el intruso modifique datos ajenos

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-12 (#14) |
| Objetivo | Impedir que el intruso modifique datos ajenos |
| Precondiciones | Dos productores; el dueño tiene un lote |
| Datos de prueba | Edición con nombre "Ataque" y una cosecha |
| Pasos | 1. El intruso hace `PUT` del lote y `POST` de un evento.<br>2. El dueño consulta. |
| Resultado esperado | El nombre y los eventos del dueño no cambian |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/security.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-DEP-01 · Documentar el rechazo previo detrás de un proxy HTTPS

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 · DEF-03 (#26) |
| Objetivo | Documentar el rechazo previo detrás de un proxy HTTPS |
| Precondiciones | Sin `TRUST_PROXY` |
| Datos de prueba | Host `agrotrack.example`, Origin `https://agrotrack.example`, `X-Forwarded-Proto: https` |
| Pasos | 1. `POST /api/auth/register`. |
| Resultado esperado | 403 (comportamiento previo a la corrección) |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/deploy.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-DEP-02 · Permitir el registro detrás de un proxy HTTPS

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 · DEF-03 (#26) |
| Objetivo | Permitir el registro detrás de un proxy HTTPS |
| Precondiciones | `TRUST_PROXY=1` |
| Datos de prueba | Mismas cabeceras que IT-DEP-01 |
| Pasos | 1. `POST /api/auth/register`. |
| Resultado esperado | 200 y cookie `agro_session` |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/deploy.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-DEP-03 · Mantener el control de origen con el proxy

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 · DEF-03 (#26) |
| Objetivo | Mantener el control de origen con el proxy |
| Precondiciones | `TRUST_PROXY=1` |
| Datos de prueba | Origin `https://otro-sitio.example` |
| Pasos | 1. `POST /api/auth/register`. |
| Resultado esperado | 403 |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/deploy.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-DEP-04 · Responder 404 JSON en rutas /api inexistentes

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 · OBS-02 (#27) |
| Objetivo | Responder 404 JSON en rutas /api inexistentes |
| Precondiciones | Productor con sesión |
| Datos de prueba | `GET /api/no-existe` |
| Pasos | 1. Pedir la ruta. |
| Resultado esperado | 404, `application/json`, "Recurso no encontrado." |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/deploy.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

### IT-DEP-05 · Mantener 401 sin sesión en rutas /api inexistentes

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 · OBS-02 (#27) |
| Objetivo | Mantener 401 sin sesión en rutas /api inexistentes |
| Precondiciones | Sin sesión |
| Datos de prueba | `GET /api/no-existe` |
| Pasos | 1. Pedir la ruta. |
| Resultado esperado | 401 |
| Resultado obtenido | 1 de 1 ejecución(es) aprobada(s) |
| Estado | ✅ Aprobado |
| Evidencia | `tests/integration/deploy.test.js` · `npm test` 13/12/2026 (Vitest 153/153) |
| Responsable | Andrew González Thorpe |
| Fecha | 13/12/2026 |

## 4. Casos de sistema (Playwright)

### SIS-01 · Recorrer el flujo completo del productor en el navegador

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-01 a HU-05, HU-09 a HU-11 (#3 a #7, #11 a #13) |
| Objetivo | Recorrer el flujo completo del productor en el navegador |
| Precondiciones | Servidor de desarrollo con base `data/e2e.sqlite` |
| Datos de prueba | Correo único por ejecución; finca, lote y cosecha de ejemplo |
| Pasos | 1. Registrarse.<br>2. Completar finca.<br>3. Crear lote y cosecha.<br>4. Generar y descargar el reporte.<br>5. Recargar y cerrar sesión. |
| Resultado esperado | Cada paso confirma; el `.txt` contiene finca, cultivo, cantidad y fecha; los datos persisten |
| Resultado obtenido | Aprobado en Chromium |
| Estado | ✅ Aprobado |
| Evidencia | `tests/browser/workflow.spec.js:3` «productor: registro, finca, lote, cosecha, reporte, persistencia y cierre» · `npm run test:e2e` 13/12/2026 |
| Responsable | Valery Barquero Noguera |
| Fecha | 13/12/2026 |

### SIS-02 · Explorar la demo privada y la búsqueda sin coincidencias

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-04 (#6) |
| Objetivo | Explorar la demo privada y la búsqueda sin coincidencias |
| Precondiciones | Servidor de desarrollo |
| Datos de prueba | Botón «Explorar con datos de ejemplo» (productor Gabriel, Lote El Roble) |
| Pasos | 1. Entrar a la demo.<br>2. Buscar un texto inexistente. |
| Resultado esperado | Se ven los ejemplos y el mensaje "No hay coincidencias" |
| Resultado obtenido | Aprobado en Chromium |
| Estado | ✅ Aprobado |
| Evidencia | `tests/browser/workflow.spec.js:20` «demo privada con ejemplos y búsqueda sin coincidencias» · `npm run test:e2e` 13/12/2026 |
| Responsable | Valery Barquero Noguera |
| Fecha | 13/12/2026 |

### SIS-03 · Confirmar que la base de datos no se descarga

| Campo | Contenido |
| --- | --- |
| Historia / requisito | RNF-02 |
| Objetivo | Confirmar que la base de datos no se descarga |
| Precondiciones | Servidor de desarrollo |
| Datos de prueba | Rutas `/@fs/<proyecto>/data/agrotrack.sqlite` y `e2e.sqlite` |
| Pasos | 1. Pedir cada ruta. |
| Resultado esperado | La respuesta no es un archivo SQLite |
| Resultado obtenido | Falló en Windows: la ruta quedó `/@fsC:\...` sin barra y Vite devolvió `index.html` con 200. No hay fuga: es DEF-07 (#31), corregido en la rama `fix/DEF-07-prueba-ruta-windows`, donde pasa 5/5 |
| Estado | ❌ Fallido |
| Evidencia | `tests/browser/workflow.spec.js:22` «la base de datos no se sirve como un archivo público» · `npm run test:e2e` 13/12/2026 |
| Responsable | Valery Barquero Noguera |
| Fecha | 13/12/2026 |

### SIS-04 · Recorrer el módulo de animales

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-13 a HU-15 (#15 a #17) |
| Objetivo | Recorrer el módulo de animales |
| Precondiciones | Productor con finca |
| Datos de prueba | Animal con identificación duplicada y eventos |
| Pasos | 1. Registrar animal.<br>2. Intentar duplicarlo.<br>3. Agregar eventos, editar y descargar el reporte.<br>4. Recargar. |
| Resultado esperado | Rechaza el duplicado; historial ordenado; reporte descargado; datos persistentes |
| Resultado obtenido | Aprobado en Chromium |
| Estado | ✅ Aprobado |
| Evidencia | `tests/browser/animals.spec.js:3` «animal registration, duplicate validation, history, editing, report and persistence» · `npm run test:e2e` 13/12/2026 |
| Responsable | Valery Barquero Noguera |
| Fecha | 13/12/2026 |

### SIS-05 · Comprobar en el navegador que un productor no ve lotes ajenos

| Campo | Contenido |
| --- | --- |
| Historia / requisito | HU-12 (#14) |
| Objetivo | Comprobar en el navegador que un productor no ve lotes ajenos |
| Precondiciones | Dos productores en contextos de navegador separados |
| Datos de prueba | Lote del primer productor |
| Pasos | 1. El segundo productor revisa *Mis lotes*.<br>2. Pide el reporte del lote ajeno y lo intenta editar.<br>3. El dueño revisa su lista. |
| Resultado esperado | El intruso no ve el lote; reporte y edición responden 404; el dueño sigue viendo su lote |
| Resultado obtenido | Aprobado en Chromium |
| Estado | ✅ Aprobado |
| Evidencia | `tests/browser/security.spec.js:3` «HU-12: un productor no ve ni puede abrir los lotes de otro productor» · `npm run test:e2e` 13/12/2026 |
| Responsable | Valery Barquero Noguera |
| Fecha | 13/12/2026 |
