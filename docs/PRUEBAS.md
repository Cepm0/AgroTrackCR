# Pruebas · AgroTrack CR

Este documento explica cómo están organizadas las pruebas automatizadas, cómo funciona cada herramienta, cómo ejecutarlas y qué historia de usuario cubre cada caso. Las herramientas son las del primer entregable (Tabla 3): **Vitest** para pruebas unitarias, **Supertest** para pruebas de integración y **Playwright** para pruebas funcionales y de sistema.

> Las pruebas automatizadas no sustituyen la revisión por pares, las pruebas de usabilidad con productores ni la aceptación del Product Owner. Esas actividades siguen pendientes (ver [ANALISIS_BRECHAS.md](ANALISIS_BRECHAS.md)).

## 1. Resumen

| Nivel (entregable, Tabla 4) | Herramienta | Carpeta | Casos | Base de datos |
| --- | --- | --- | --- | --- |
| Unitarias | Vitest | `tests/unit/` | 39 | No usa |
| Integración (API) y seguridad | Vitest + Supertest | `tests/integration/` | 109 | SQLite en memoria, nueva en cada prueba |
| Sistema / funcionales (navegador) | Playwright + Chromium | `tests/browser/` | 5 | `data/e2e.sqlite` (separada de la de desarrollo) |
| Aceptación | Manual, con productores | Sección 6 de este documento | — | Instancia de prueba |

Un mismo caso parametrizado (`it.each`) cuenta una vez por cada dato que prueba; por eso hay 148 casos de Vitest repartidos en 6 archivos.

## 2. Requisitos previos

```sh
npm ci                              # instala dependencias, incluidas vitest, supertest y @playwright/test
npx playwright install chromium     # una sola vez: descarga el navegador que usa Playwright
```

Node.js 24 o superior (la app usa `node:sqlite`). Node avisa de que SQLite es "experimental"; es solo un aviso.

## 3. Cómo ejecutarlas

| Comando | Qué hace |
| --- | --- |
| `npm test` | Todas las pruebas de Vitest (unitarias + integración). Unos 2 segundos. |
| `npm run test:unit` | Solo `tests/unit/`. |
| `npm run test:integration` | Solo `tests/integration/` (Supertest). |
| `npm run test:watch` | Vitest en modo observación: repite las pruebas al guardar un archivo. |
| `npm run test:coverage` | Pruebas de Vitest con informe de cobertura del servidor en consola y en `test-results/coverage/index.html`. |
| `npm run test:e2e` | Pruebas de Playwright. Arranca la app sola en el puerto 3100. |
| `npm run test:all` | Vitest y después Playwright. |

Ejecutar una parte concreta:

```sh
npx vitest run tests/integration/auth.test.js     # un archivo
npx vitest run -t "IT-LOTE"                       # casos cuyo nombre contiene el texto
npx playwright test tests/browser/security.spec.js
npx playwright test -g "demo"                     # una prueba de navegador por título
npx playwright test --headed                      # ver el navegador mientras se ejecuta
npx playwright test --ui                          # interfaz gráfica de Playwright
```

Las pruebas de Vitest son independientes entre sí, así que se pueden filtrar con `-t` sin preparar nada antes.

### Variables para Playwright

| Variable | Uso |
| --- | --- |
| (ninguna) | Playwright arranca `node server/index.js` en el puerto 3100 con `DATABASE_PATH=data/e2e.sqlite`. Si ya hay algo escuchando en 3100, lo reutiliza. |
| `PLAYWRIGHT_BASE_URL` | Probar una instancia que ya está corriendo (por ejemplo `http://127.0.0.1:3000`). En ese caso Playwright no arranca ningún servidor y las cuentas de prueba se crean en la base de esa instancia. |
| `CHROMIUM_PATH` | Usar un Chromium concreto. Si no se define, se usa `/usr/bin/chromium` cuando existe (Linux) o el Chromium de Playwright. |

Capturas, descargas y trazas de fallos quedan en `test-results/` (ignorada por Git).

## 4. Cómo funciona cada herramienta

### 4.1 Vitest (pruebas unitarias)

Vitest busca archivos `*.test.js` en las carpetas indicadas en [vitest.config.js](../vitest.config.js) y ejecuta los bloques `describe`/`it`. Cada `expect(...)` compara el resultado con el valor esperado; si no coincide, la prueba falla y muestra la diferencia.

[tests/unit/validation.test.js](../tests/unit/validation.test.js) prueba directamente las funciones de [server/validation.js](../server/validation.js), sin servidor ni base de datos:

- `positiveQuantity`: cantidades válidas e inválidas, con valores límite (0, 0.001, 100 000 000 y 100 000 000.01).
- `validDate`: fechas inexistentes (30 de febrero), formatos incorrectos, años bisiestos y el límite "hoy".
- Zona horaria: con `vi.useFakeTimers` y `vi.setSystemTime` se simula una hora concreta para comprobar que "hoy" se calcula en hora de Costa Rica y no en UTC.

```js
it.each([-1,0,'abc'])('rechaza %j',value=>{
 expect(positiveQuantity(value)).toBe(false);
});
```

### 4.2 Supertest (pruebas de integración)

Supertest envía peticiones HTTP reales a la aplicación Express sin abrir un puerto fijo. Así se prueba juntos el enrutamiento, la validación, la sesión y la base de datos.

- Cada prueba llama a `createApp()`, que crea la app con una base **SQLite en memoria**. Ninguna prueba depende de otra ni toca `data/agrotrack.sqlite`.
- `request.agent(app)` conserva la cookie de sesión entre peticiones, como un navegador. El ayudante `producer(app)` de [tests/integration/helpers.js](../tests/integration/helpers.js) registra un productor, completa su finca y devuelve ese agente.
- La fecha del sistema se fija en el **1 de noviembre de 2026** (`fixToday()`), para que las reglas "no se permiten fechas futuras" den el mismo resultado cualquier día.

```js
const p=await producer(app);                         // productor con sesión y finca
const lot=await createLot(p);                        // POST /api/lots → 201
await p.post(`/api/lots/${lot.id}/events`)
 .send({...HARVEST,quantity:-1})
 .expect(400);                                       // cantidad negativa rechazada
```

| Archivo | Historias |
| --- | --- |
| `auth.test.js` | HU-11 |
| `profile-lots.test.js` | HU-01, HU-02, HU-03, HU-04 |
| `events-reports.test.js` | HU-05 a HU-09 |
| `security.test.js` | HU-12 y controles generales de seguridad |
| `animals.test.js` | AN-01 a AN-05 |

### 4.3 Playwright (pruebas de sistema en navegador)

Playwright abre Chromium sin ventana y usa la aplicación como lo haría una persona: escribe en campos buscados por su etiqueta (`getByLabel('Cultivo')`), pulsa botones por su nombre (`getByRole('button',{name:'Guardar lote'})`) y comprueba lo que aparece en pantalla. Al buscar por etiqueta y rol, las pruebas también verifican de forma indirecta que la interfaz es accesible.

- La configuración está en [playwright.config.js](../playwright.config.js). Arranca el servidor de desarrollo, espera a que responda y ejecuta las pruebas de una en una (`workers:1`).
- `workflow.spec.js`: flujo completo del productor (registro, finca, lote, cosecha, reporte, descarga del `.txt`, recarga, vista móvil de 390 px y cierre de sesión); demostración con datos de ejemplo y búsqueda; la base de datos no se descarga por URL.
- `animals.spec.js`: registro de animal, rechazo de identificación duplicada, evento, edición, reporte descargado y persistencia.
- `security.spec.js`: dos productores en navegadores separados; el segundo no ve ni puede abrir el lote del primero.

## 5. Matriz de trazabilidad (requisito → caso de prueba)

Los identificadores de caso aparecen en el nombre de cada prueba, así que se pueden buscar en la salida o filtrar con `npx vitest run -t "<ID>"`.

| Historia | Criterio de aceptación (resumen) | Casos automatizados | Nivel |
| --- | --- | --- | --- |
| HU-01 | Guardar perfil con campos obligatorios y confirmar | IT-PERF-01, IT-PERF-03; navegador: flujo del productor | Integración, sistema |
| HU-02 | Registrar finca y asociarla al perfil | IT-PERF-01 a 03; IT-LOTE-01 (finca obligatoria) | Integración, sistema |
| HU-03 | Identificador único generado por el servidor | IT-LOTE-02, 03, 04, 05, 09 | Integración, sistema |
| HU-04 | Consultar y modificar lotes | IT-LOTE-06, 07, 08 | Integración, sistema |
| HU-05 | Cosecha con fecha y cantidad válidas | UT-01, UT-02, UT-03; IT-EVT-01 a 07; navegador: cosecha | Unitaria, integración, sistema |
| HU-06 | Insumo con fecha, insumo y cantidad | IT-EVT-08, 09 | Integración |
| HU-07 | Actividad con fecha y descripción en el historial | IT-EVT-10 | Integración |
| HU-08 | Historial ordenado cronológicamente | IT-HIST-01; IT-REP-01 | Integración |
| HU-09 | Reporte con identificación del lote y actividades | IT-REP-01, 02, 03; navegador: generar reporte | Integración, sistema |
| HU-10 | Descargar archivo legible | Navegador: descarga `.txt` y comprobación de su contenido | Sistema |
| HU-11 | Acceso con credenciales correctas; rechazo en caso contrario | IT-AUTH-01 a 10; navegador: registro y cierre de sesión | Integración, sistema |
| HU-12 | Denegar acceso a registros de otro productor | IT-SEG-01, 02, 03; navegador: `security.spec.js` | Integración, sistema (seguridad) |
| RNF seguridad | Sesión obligatoria, CSRF, entradas mal formadas, cabeceras (CSP, anti-clickjacking, Permissions-Policy, HSTS) | IT-SEG-04 a 14; navegador: base no descargable; OWASP ZAP baseline | Integración, sistema |
| RNF despliegue | Funcionar detrás de un proxy HTTPS; errores JSON coherentes en la API | IT-DEP-01 a 05 | Integración |
| RNF usabilidad | Interfaz utilizable a 390 px sin desbordamiento | Navegador: vista móvil (flujo y animales) | Sistema; aceptación humana pendiente |
| AN-01 | Finca obligatoria; registrar y editar animal; identificación única | IT-AN-01 a 04; navegador: animales | Integración, sistema |
| AN-02 | Rechazar datos inválidos de la ficha | IT-AN-05; navegador: duplicado | Integración, sistema |
| AN-03 | Eventos con fecha desde el ingreso; ingreso no movible tras eventos | IT-AN-06, 08, 09 | Integración, sistema |
| AN-04 | Historial y reporte cronológico | IT-AN-07; navegador: reporte descargado | Integración, sistema |
| AN-05 | Denegar acceso a animales ajenos | IT-SEG-01, 02 | Integración |
| AN-06 | Persistencia tras recarga y vista a 390 px | Navegador: animales | Sistema |

Las 12 historias tienen al menos un caso automatizado (meta del OE-2: 100 %). El mapa mínimo del OE-2 (2 unitarias, 2 de integración, 1 de sistema y 1 de aceptación) se cumple en las tres primeras categorías; la de aceptación es el guion manual de la sección 6 y aún no se ha ejecutado con productores.

## 6. Guion de aceptación manual (OE-6)

1. Crear una cuenta propia con un correo no registrado y una contraseña de al menos ocho caracteres.
2. Completar perfil y finca. Intentar un área negativa y comprobar que no se guarda. Guardar datos válidos.
3. Crear dos lotes, editar uno y comprobar que sus identificadores no cambian ni se repiten.
4. Registrar cosecha, insumo y actividad. Probar cantidad cero y fecha futura y verificar que se rechazan.
5. Filtrar el historial por lote y tipo y contrastarlo con los datos introducidos.
6. Generar un reporte, descargarlo y abrirlo. Comparar finca, cultivo, cantidades y fechas.
7. Cerrar sesión, volver a entrar y verificar que los datos siguen ahí.
8. Con otra cuenta, confirmar que no aparecen los registros anteriores.
9. Repetir las tareas clave con al menos tres productores o representantes. Registrar ayuda solicitada, errores y tiempo, y calcular el porcentaje que termina sin ayuda. Meta del OE-6: al menos 80 %.

Usar las plantillas de [PLANTILLAS.md](PLANTILLAS.md) para registrar sesiones y defectos.

## 7. Resultados de la última ejecución

Ejecución del 12 de diciembre de 2026 en Linux, Node.js 22.23, Chromium headless 156, rama `qa/entrega-final`:

| Suite | Resultado |
| --- | --- |
| Vitest unitarias | 39 de 39 aprobadas |
| Vitest + Supertest integración | 114 de 114 aprobadas (incluye IT-DEP-01 a 05) |
| Playwright | 5 de 5 aprobadas |
| Cobertura del servidor (`server/`, sin `index.js`) | 100 % de sentencias y funciones; 98,54 % de ramas (203/206) |
| `npm audit` | 0 vulnerabilidades conocidas |
| `npm run build` | Aprobada |

Capturas del recorrido en [docs/evidencias/capturas/](evidencias/capturas/) (`npm run evidencias`).

### Ejecución anterior

Ejecución del 6 de diciembre de 2026 en macOS (Apple Silicon), Node.js 25.3.0, Chromium de Playwright (headless shell v1248):

| Suite | Resultado |
| --- | --- |
| Vitest unitarias | 39 de 39 aprobadas |
| Vitest + Supertest integración | 109 de 109 aprobadas |
| Playwright | 5 de 5 aprobadas |
| Cobertura del servidor (`server/`, sin `index.js`) | 100 % de sentencias y funciones; 99 % de ramas |
| `npm audit` (escaneo de dependencias) | 0 vulnerabilidades conocidas |
| `npm run build` | Aprobada |

La cobertura por líneas es poco informativa en este proyecto, porque cada ruta está escrita en una sola línea larga; la cobertura de ramas es la métrica útil. `npm audit` revisa solo vulnerabilidades conocidas en dependencias; no equivale a una auditoría de seguridad.

## 8. Defectos y observaciones encontrados por las pruebas

| ID | Caso | Severidad | Descripción | Estado |
| --- | --- | --- | --- | --- |
| DEF-01 | IT-SEG-08 | Media | Un cuerpo JSON de más de 40 kB devolvía **500** "No fue posible completar la operación" y registraba un error del servidor. Debía responder **413**. | Corregido en `server/app.js`: responde 413 "La solicitud es demasiado grande." |
| DEF-02 | Navegador: base no descargable | Baja (prueba) | La prueba usaba una ruta fija de otra máquina (`/@fs/workspace/Cepm0.github.io/...`). En otro equipo esa ruta no existe, Vite devolvía `index.html` con 200 y la prueba fallaba sin que hubiera fuga. | Corregido: la prueba usa la ruta real del proyecto y verifica que la respuesta no sea un archivo SQLite. |
| OBS-01 | Exploración manual | Baja | En modo desarrollo, Vite sirve el código fuente del servidor (por ejemplo `/server/app.js`). No contiene secretos y en producción solo se sirve `dist/`. | Abierta. Opcional: añadir `'**/server/**'` a `fs.deny` en `server/index.js`. |
| DEF-03 | Revisión estática previa al despliegue; IT-DEP-01/02/03 | Alta (bloquea el despliegue) | Detrás de un proxy HTTPS, Express veía `req.protocol` = `http` y el control de origen rechazaba con **403** todo POST/PUT enviado desde `https://` (registro, inicio de sesión y formularios). | Corregido en `server/app.js`: variable `TRUST_PROXY` (p. ej. `1`). Repruebas IT-DEP-01 a 03 aprobadas el 12/12/2026. |
| OBS-02 | Revisión estática; IT-DEP-04/05 | Baja | Con sesión iniciada, una ruta `/api` inexistente respondía **200** con el HTML de la SPA en lugar de un error JSON. | Corregido: responde 404 `Recurso no encontrado.` Repruebas IT-DEP-04 y 05 aprobadas el 12/12/2026. |
| DEF-04 | OWASP ZAP baseline local (13/12/2026), alerta 10038; IT-SEG-10 | Media | El servidor no enviaba `Content-Security-Policy` en `/`. | Corregido en `server/app.js`: CSP `default-src 'self'` compatible con la interfaz compilada (en desarrollo se omite porque Vite inyecta scripts en línea, IT-SEG-14). Reprueba: IT-SEG-10 y ZAP local sin la alerta el 13/12/2026. |
| DEF-05 | OWASP ZAP baseline local (13/12/2026), alerta 10020; IT-SEG-11 | Media | Faltaba una cabecera anti-clickjacking: la aplicación podía cargarse dentro de un marco de otro sitio. | Corregido: `X-Frame-Options: DENY` y `frame-ancestors 'none'` en la CSP. Reprueba: IT-SEG-11 y ZAP local sin la alerta el 13/12/2026. |
| DEF-06 | OWASP ZAP baseline local (13/12/2026), alerta 10055 en `/robots.txt` y `/sitemap.xml`; IT-SEG-12 | Media | En una ruta inexistente de la interfaz, la página 404 de Express reemplazaba la CSP por `default-src 'none'`, sin `frame-ancestors` ni `form-action`. | Corregido: `serveClient()` en `server/app.js` sirve `dist/` y responde 404 con texto propio, conservando la CSP completa. Reprueba: IT-SEG-12 y ZAP local sin la alerta el 13/12/2026. |

## 9. Ampliación: animales

La sección de animales se añadió por solicitud posterior del equipo; no forma parte de las 12 historias originales. Sus casos (AN-01 a AN-06) están en la matriz de la sección 5. Los ejemplos son ficticios y los registros no son certificados sanitarios ni recomendaciones veterinarias.
