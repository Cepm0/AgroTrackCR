# Reporte para la presentación final · AgroTrack CR

Paquete de evidencia para preparar la presentación del curso Pruebas y Aseguramiento de la Calidad del Software (ULACIT). Cada número indica de dónde sale; todos están también en [metricas.json](metricas.json). Lo que no existe o no se pudo medir aparece como **⏳ pendiente**, con lo que falta.

| Dato | Valor |
| --- | --- |
| Fecha de medición | 13/12/2026 |
| Rama medida | `presentacion/evidencias`, creada desde `origin/qa/entrega-final` (commit `3713410`). `main` (`90fa961`) todavía no tiene `docs/entrega-final/`: no se ha combinado ni el PR #1 ni la rama `qa/entrega-final` |
| Entorno | Windows 11, Node.js 22.22.0, Playwright 1.64.1, Chromium headless |
| Salidas de los comandos | [salidas/](salidas/) (`01-test-coverage.txt`, `02-test-e2e.txt`, `03-npm-audit.*`, `04-build.txt`, `05-evidencias.txt`) |
| Ramas que contienen trabajo sin combinar | `fix/DEF-04-cabeceras` (DEF-04 a DEF-06 y escaneo ZAP local) y `fix/DEF-07-prueba-ruta-windows` (DEF-07). Sus datos se citan aquí, pero **todavía no tienen PR abierto** |

---

## 1. Problema, objetivos y alcance

**Datos clave**
- Problema: trazabilidad agrícola para los productores de la Asociación de Productores Independientes del Valle (APIV), una organización ficticia definida en el primer entregable (`README.md`).
- MVP: 12 historias (HU-01 a HU-12): perfil y finca, lotes, cosechas, insumos y actividades, historial, reporte descargable y autenticación con aislamiento por productor (`README.md`, sección "Funciones implementadas").
- Ampliación fuera del alcance original: módulo de animales (AN-01 a AN-06), registrado como CC-02.
- Objetivos específicos: OE-1 requisitos · OE-2 plan de QA · OE-3 diseño · OE-4 MVP con revisión por pares · OE-5 verificación · OE-6 validación con usuarios (`08_CIERRE.md` §2).

**Qué decir**
- El producto resuelve una necesidad concreta: demostrar de dónde viene un lote y qué se le hizo, con un reporte.
- El alcance se mantuvo en las 12 historias; los cambios (SQLite, animales, roles) se formalizaron en el control de cambios.
- No hay pagos, inventario, integraciones externas ni certificación oficial (`README.md`, "QA y límites").

**Capturas:** `10-producto-01-inicio-sesion.png`, `10-producto-08-T5-reporte-trazabilidad.png`, `30-github-repo.png`

**Pendiente:** ⏳ el primer entregable (problema, objetivo general y cronograma originales) no está en el repositorio; hay que tomarlo del documento del equipo.

## 2. Metodología y calendario de sprints

**Datos clave**
- Marco: Scrum. La tabla por sprint de `05_EVIDENCIAS_SCRUM.md` §2 (objetivo, comprometido, terminado, impedimentos) está **vacía ⏳**.
- Historial de Git por fecha (`git log --remotes=origin`, 30 commits): 26/10 (1), 27/10 (2), 06/12 (1), 10/12 (4), 12/12 (18), 13/12 (4).
- Hitos del historial: 26/10 commit inicial · 27/10 aplicación con HU-01 a HU-12 y módulo de animales · 06/12 migración a Vitest/Supertest y documentación · 10/12 pipeline de CI/CD (PR #1) · 12–13/12 actividades de cierre, DEF-03 a DEF-07.

**Qué decir**
- El historial muestra el trabajo concentrado en dos momentos: fin de octubre (producto) y diciembre (calidad y cierre). Conviene reconocerlo en la retrospectiva.
- Los impedimentos que ya se ven en el repositorio: commits directos a `main`, primera ejecución del pipeline fallida y falta de permisos para proteger `main` (05 §5).

**Capturas:** `31-github-commits.png`, `32-github-commits-qa.png`; ⏳ C-07 (tablero).

**Pendiente:** ⏳ fechas reales de los sprints, minutas, grabaciones y tablero (C-07). No se reconstruyen.

## 3. Backlog, historias y criterios de aceptación

**Datos clave**
- 12 historias del MVP + 6 casos de la ampliación de animales (AN-01 a AN-06), todos en la matriz de `docs/PRUEBAS.md` §5.
- Historias nuevas propuestas para animales (HU-13 a HU-15) sin criterios todavía (`04_CONTROL_CAMBIOS.md`, CC-02).
- **Historias con ≥ 3 escenarios Dado/Cuando/Entonces (exitoso, alternativo y error): ⏳ no se puede verificar.** Los escenarios están en el primer entregable, que no está en el repositorio. La revisión estática (RQ-1) afirma que las 12 tienen criterios verificables, pero esa revisión aún no tiene firma.
- Backlog en GitHub Projects: ❌ sin evidencia (`ANALISIS_BRECHAS.md` §3, 1.2.2); el repositorio tiene 0 Issues.

**Qué decir**
- Cada historia tiene al menos un caso automatizado (100 %, sección 8).
- Los refinamientos de HU-08 (orden del historial) y HU-10 (descarga `.txt`, no PDF) están en CC-04.

**Capturas:** `52-trazabilidad.png`, `40-github-issues.png`

**Pendiente:** ⏳ contar los escenarios en el primer entregable; ⏳ captura del backlog (C-07).

## 4. Verificación de requisitos y revisión estática

**Datos clave** (`03_REVISION_ESTATICA.md`)
- 4 listas aplicadas: requisitos (RQ-1 a RQ-7), arquitectura (AR-1 a AR-6), modelo de datos (MD-1 a MD-6) y código (CR-1 a CR-13).
- Hallazgos: DEF-03 (Alta, corregido), OBS-02 (Baja, corregido), H-01 perfil sin validar (Media), H-02 rutas en una sola línea (Baja), H-03 faltan CSP, anti-clickjacking y HSTS (Media; confirmado después por ZAP como DEF-04 a DEF-06), H-04 sesiones vencidas sin depurar (Baja).
- PR #1: abierto, checks en verde, **0 aprobaciones** al 13/12/2026 (API de GitHub).

**Qué decir**
- La revisión estática encontró el defecto más grave del proyecto (DEF-03) **antes** de desplegar.
- H-03 se anticipó en la revisión y se confirmó con el escaneo dinámico: la verificación estática y la dinámica se complementan.

**Capturas:** `35-github-pr1.png`, `36-github-pr1-checks.png`, `53-defectos.png`

**Pendiente:** ⏳ firma del revisor (§7) y aprobación del PR #1 por alguien distinto de `Cepm0` (C-01).

## 5. Refinamiento y gestión de cambios

**Datos clave** (`04_CONTROL_CAMBIOS.md`)

| ID | Cambio | Tipo | Estado |
| --- | --- | --- | --- |
| CC-01 | SQLite en lugar de PostgreSQL | Tecnología | Implementado · ⏳ aprobación |
| CC-02 | Módulo de animales | Alcance (ampliación) | Implementado · ⏳ aprobación |
| CC-03 | Pruebas en Vitest + Supertest | Proceso | Implementado · ⏳ aprobación |
| CC-04 | Refinamiento de HU-08 y HU-10 | Requisitos | Implementado · ⏳ confirmar redacción |
| CC-05 | Solo rol productor | Alcance (reducción) | Implementado · ⏳ aprobación |

Cambios formalizados con aprobación: **0 de 5** (06 §3).

**Qué decir**
- Cada cambio tiene análisis de impacto (alcance, calidad, despliegue, documentos).
- Son regularizaciones de cambios ya implementados; la lección es aprobarlos antes de implementar (LA-05).

**Capturas:** ninguna automatizable; ⏳ minuta o captura de la aprobación del Product Owner.

**Pendiente:** ⏳ solicitante, decisión, fecha y firma de cada CC.

## 6. Estándares

| Estándar | Evidencia en el repositorio | Estado |
| --- | --- | --- |
| Programación | No hay configuración de linter ni formateador (sin ESLint, Prettier ni `.editorconfig`). Las rutas de `server/app.js` están en una sola línea (H-02, CR-12) | ❌ |
| Nomenclatura | IDs consistentes: HU-xx, UT-xx, IT-<módulo>-xx, DEF-xx, OBS-xx, CC-xx; capturas `AAAA-MM-DD_actividad_descripcion.png` (00 §4) | ✅ |
| Manejo de errores | Respuestas JSON `{error}` con 400, 401, 404, 409, 413, 429 y 500; un manejador final sin detalles internos (`server/app.js`; IT-SEG-07, IT-SEG-08, IT-DEP-04/05) | ✅ |
| Base de datos | SQL parametrizado con `?` (CR-6), claves foráneas activadas, tablas `CREATE TABLE IF NOT EXISTS`, filtro por `user_id` en cada consulta (CR-5); diccionario en `ARQUITECTURA.md` §4.2 | ✅ (JSON en texto como deuda, MD-5) |
| Control de versiones | Ramas `feature/`, `qa/` y `fix/`; mensajes en español en imperativo con ID (00 §5). Pero `main` no tiene ningún commit combinado por PR (0 de 4) | 🟡 |
| Revisiones | Listas de chequeo en `PLANTILLAS.md` §4 y §5, aplicadas en 03 | 🟡 sin firma |
| Seguridad | Diseño en `ARQUITECTURA.md` §5; scrypt + sal, cookie HttpOnly/SameSite, CSRF por origen, bloqueo tras 20 intentos, cabeceras (en rama `fix/DEF-04-cabeceras`) | ✅ / 🟡 |

**Qué decir:** el estándar más débil es el de estilo de código; es una mejora barata (formatear con Prettier en un PR sin cambios de lógica).

**Capturas:** `33-github-ramas.png`, `51-arquitectura.png`

## 7. Plan de pruebas y pirámide

**Datos clave** (`PLAN_QA.md` §3 y conteo real del 13/12/2026)

| Nivel | Herramienta | Casos | Fuente |
| --- | --- | --- | --- |
| Aceptación (manual) | Guion con productores | 9 pasos definidos · **0 ejecutados ⏳** | `PRUEBAS.md` §6 |
| Sistema | Playwright + Chromium | 5 | `tests/browser/` |
| Integración | Vitest + Supertest | 114 | `tests/integration/` (6 archivos) |
| Unitarias | Vitest | 39 | `tests/unit/validation.test.js` |
| Seguridad (transversal) | Supertest, Playwright, `npm audit`, OWASP ZAP | IT-SEG-01..09, IT-DEP-01..05, `security.spec.js`; ZAP local | `PRUEBAS.md` §5 |

Integración por archivo: perfil y lotes 28 · eventos y reportes 23 · animales 23 · seguridad 22 · autenticación 13 · despliegue 5.

**Justificación:** la forma no es una pirámide clásica: hay más pruebas de integración que unitarias. Es deliberado. Casi toda la lógica vive en las rutas de Express (validación, propiedad, sesión), así que la forma más barata y estable de verificarla es con Supertest contra una base en memoria nueva por prueba. Las unitarias cubren solo las reglas puras (cantidades, fechas). Las de sistema son pocas y caras: cubren los flujos completos.

**Técnicas** (`PLAN_QA.md` §3.2): partición de equivalencia, valores límite, tabla de decisión, transición de estados, casos de uso, cobertura de sentencias y ramas, pruebas negativas y de abuso.

**Capturas:** `20-pruebas-vitest.png`, `21-pruebas-playwright.png`

**Pendiente:** ⏳ aprobación del PLAN_QA (está en borrador) y ejecución de la aceptación manual.

## 8. Casos de prueba y resultados

**Datos clave** (ejecución del 13/12/2026; [salidas/](salidas/))

| Medición | Resultado | Fuente |
| --- | --- | --- |
| Vitest (unitarias + integración) | **153/153** | `01-test-coverage.txt` |
| Playwright (sistema) | **4/5 en Windows**; 5/5 en CI (Linux) | `02-test-e2e.txt`; Actions ejecución 49191025563 |
| Automatizadas aprobadas | **99,37 %** = (153 + 4) ÷ (153 + 5) | metricas.json |
| Cobertura del servidor | 100 % sentencias · **98,54 % ramas** (203/206) · 100 % funciones | `01-test-coverage.txt` |
| `npm audit` | 0 vulnerabilidades | `03-npm-audit.json` |
| `npm run build` | Aprobada | `04-build.txt` |
| Cobertura de requisitos | 12/12 historias con ≥ 1 caso (100 %) | `PRUEBAS.md` §5 |

**La prueba que falla en Windows** es "la base de datos no se sirve como un archivo público" (`workflow.spec.js:22`). No es una fuga: la prueba arma la ruta como `/@fsC:\...` y Vite responde `index.html` con 200. Está registrada como **DEF-07** y corregida en `fix/DEF-07-prueba-ruta-windows` (sin combinar). Con esa corrección pasa 5/5 en Windows. Se dejó tal cual en esta medición, porque la regla es no tocar la suite de regresión.

**Qué decir**
- Meta de liberación ≥ 90 % de casos aprobados: se cumple con 99,37 %, y con 100 % en CI.
- La cobertura de ramas (98,54 %) supera la meta del 80 %; la de líneas no se usa porque las rutas están en una sola línea.

**Capturas:** `20-pruebas-vitest.png`, `21-pruebas-playwright.png`, `22-cobertura-detalle.png`, `38-github-actions-ejecucion.png`

## 9. Defectos y análisis de causa raíz

**Registro** (`PRUEBAS.md` §8 y ramas `fix/*`)

| ID | Severidad | Origen | Módulo | Corrección | Reprueba / estado |
| --- | --- | --- | --- | --- | --- |
| DEF-01 | Media | Pruebas automatizadas | API: errores | 413 en cuerpos > 40 kB | IT-SEG-08 ✅ |
| DEF-02 | Baja (prueba) | Pruebas automatizadas | Suite de pruebas | Ruta del proyecto en lugar de una fija | ✅ |
| OBS-01 | Baja | Exploración manual | Vite en desarrollo | Opcional: `fs.deny` de `server/` | Abierta |
| DEF-03 | **Alta** | Revisión estática | Seguridad HTTP / despliegue | `TRUST_PROXY` (commit `a59e85f`) | IT-DEP-01..03 ✅ |
| OBS-02 | Baja | Revisión estática | API: errores | 404 JSON en `/api` inexistente | IT-DEP-04/05 ✅ |
| DEF-04 | Media | OWASP ZAP | Seguridad HTTP / despliegue | Content-Security-Policy | IT-SEG-10 ✅ · rama sin PR |
| DEF-05 | Media | OWASP ZAP | Seguridad HTTP / despliegue | `X-Frame-Options` + `frame-ancestors` | IT-SEG-11 ✅ · rama sin PR |
| DEF-06 | Media | OWASP ZAP | Seguridad HTTP / despliegue | 404 propio que conserva la CSP | IT-SEG-12 ✅ · rama sin PR |
| DEF-07 | Baja (prueba) | Pruebas automatizadas | Suite de pruebas | Ruta `/@fs` en formato URL | 5/5 en Windows ✅ · rama sin PR |

Totales: 9 registros (7 DEF + 2 OBS) · Alta 1 · Media 4 · Baja 4 · críticos 0 · abiertos 1 (OBS-01).

**Pareto por módulo**

| Módulo | Registros | % | % acumulado |
| --- | --- | --- | --- |
| Seguridad HTTP / despliegue (DEF-03, 04, 05, 06) | 4 | 44 % | 44 % |
| API: manejo de errores (DEF-01, OBS-02) | 2 | 22 % | 67 % |
| Suite de pruebas: portabilidad (DEF-02, DEF-07) | 2 | 22 % | 89 % |
| Servidor de desarrollo (OBS-01) | 1 | 11 % | 100 % |

**Pareto por origen:** pruebas automatizadas 3 (DEF-01, 02, 07) · OWASP ZAP 3 (DEF-04, 05, 06) · revisión estática 2 (DEF-03, OBS-02) · exploración 1 (OBS-01).

Lectura: casi la mitad de los defectos está en la frontera con el entorno de producción (proxy HTTPS y cabeceras del navegador). Ninguno lo encontraron las pruebas funcionales, porque todas corrían en HTTP local.

**5 Porqués de DEF-03** (propuesta para validar con el equipo; cada respuesta se apoya en un documento del repositorio)

1. ¿Por qué el registro y el inicio de sesión respondían 403 detrás de HTTPS? Porque el control de origen compara la cabecera `Origin` (`https://…`) con `req.protocol` + host, y `req.protocol` valía `http` (`PRUEBAS.md` §8, DEF-03).
2. ¿Por qué `req.protocol` valía `http`? Porque el proxy termina TLS y reenvía la petición en HTTP; Express solo usa `X-Forwarded-Proto` si `trust proxy` está activado, y no lo estaba (`server/app.js`, comentario de DEF-03).
3. ¿Por qué no estaba activado? Porque la aplicación se diseñó y probó solo en HTTP local (`README.md`: "En desarrollo se usa HTTP local… La configuración HTTPS… no se ha ejecutado ni verificado").
4. ¿Por qué las pruebas no lo detectaron? Porque ninguna simulaba un proxy y no existía un ambiente desplegado con HTTPS (`PLAN_QA.md` §5: instancia con HTTPS "Pendiente").
5. ¿Por qué no había ese ambiente? Porque el despliegue (WBS 1.5.6.3) quedó para el final del proyecto (`ANALISIS_BRECHAS.md` §3: ❌).

**Causa raíz propuesta:** no había un ambiente de pruebas equivalente a producción desde temprano, y los requisitos de despliegue no se tomaron en cuenta en el diseño. **Acción:** desplegar un ambiente de pruebas en las primeras semanas y agregar pruebas que simulen el proxy (como IT-DEP-01 a 03).

**Capturas:** `53-defectos.png`

**Pendiente:** ⏳ defectos de pruebas cruzadas y de usabilidad, DRE y tiempo medio de corrección (06 §2). Los Issues de GitHub son 0, así que el tiempo de corrección no se puede calcular desde GitHub.

## 10. Trazabilidad de punta a punta (DEF-03 sobre HU-11)

| Eslabón | Evidencia real |
| --- | --- |
| Necesidad | Que el productor entre a la aplicación publicada en Internet de forma segura (`README.md`: "Para despliegue, configura un proxy HTTPS…") |
| Requisito | RNF-02 seguridad / NF-06 "En producción la app se sirve por HTTPS con cookies `Secure`" (`PLAN_QA.md` §2) |
| Historia | HU-11 "Acceso con credenciales correctas; rechazo en caso contrario" (`PRUEBAS.md` §5) |
| Escenario | Derivado de la prueba, porque el escenario original del primer entregable no está en el repositorio: **Dado** que la app corre detrás de un proxy HTTPS con `TRUST_PROXY=1`, **cuando** un productor se registra desde `https://`, **entonces** recibe 200 y la cookie `agro_session` |
| Código | `server/app.js`: `trust proxy` según `TRUST_PROXY` y control de origen en el middleware de la línea 12 |
| Caso | `tests/integration/deploy.test.js`: IT-DEP-01 (sin `TRUST_PROXY` se rechaza, comportamiento previo), IT-DEP-02 (con `TRUST_PROXY=1` funciona), IT-DEP-03 (un origen distinto sigue rechazado) |
| Resultado | Antes de la corrección: 403 "Origen no permitido" |
| Defecto | DEF-03, severidad Alta, encontrado en la revisión estática AR-5 (`03_REVISION_ESTATICA.md` §3) |
| Corrección | Commit `a59e85f` "Corregir DEF-03 (proxy HTTPS) y OBS-02…"; `render.yaml` define `TRUST_PROXY=1` |
| Reprueba | IT-DEP-01 a 03 aprobadas el 12/12/2026 y en la medición de hoy (153/153). ⏳ Falta D-3 en el despliegue real (`07_DESPLIEGUE_SEGURIDAD.md` §4) |

Alternativa para la demo: HU-12 (aislamiento) → `ownLot()` en `server/app.js` (filtra por `id` y `user_id`) → IT-SEG-01 a 03 en `tests/integration/security.test.js` y `tests/browser/security.spec.js` → captura `10-producto-12-HU12-lote-ajeno-404.png`.

## 11. Pruebas cruzadas

**Datos clave** (`02_PRUEBAS_CRUZADAS.md`): plantillas listas para recibir defectos (flujo con Issue, rama `fix/DEF-xx`, PR y reprueba) y para el informe al otro grupo (XC-xx, XD-xx). Intercambio: **⏳ no realizado**.

**Qué decir:** el procedimiento ya se probó con nuestros propios defectos (DEF-04 a DEF-07: rama, prueba que falla antes, corrección y reprueba).

**Capturas:** ⏳ C-09 (informe recibido) y C-10 (Issue con su commit).

**Pendiente:** ⏳ todo el intercambio: grupo asignado, informe recibido y enviado, repruebas.

## 12. Validación con usuarios

**Datos clave** (`01_VALIDACION_USUARIOS.md`): protocolo con consentimiento, 6 tareas (T1 a T5 y T6 opcional), registro por sesión, cuestionario SUS y consolidado. Metas: efectividad ≥ 80 % con ≥ 3 participantes (OE-6) y SUS ≥ 68.

**Resultados:** ⏳ 0 de 3 sesiones realizadas; efectividad, eficiencia, errores y SUS sin datos.

**Qué decir:** es el pendiente de mayor impacto: sin él no se puede firmar el acta de aceptación ni cerrar OE-1 ni OE-6.

**Capturas:** ⏳ C-08.

## 13. Automatización y CI/CD

| Elemento | Implementación (`.github/workflows/ci.yml`, `docs/CI_CD.md`) |
| --- | --- |
| Disparador | `push`, PR hacia `main` y `workflow_dispatch` |
| Compilación | Node.js 24, `npm ci`, `vite build` |
| Análisis | `npm audit --audit-level=high` (falla con altas o críticas); escaneo dinámico ZAP en un flujo manual aparte (`zap.yml`, rama `qa/entrega-final`) |
| Pruebas | Unitarias, integración, cobertura V8 (meta ≥ 80 % de ramas) y Playwright |
| Validaciones | La comprobación "Verificaciones obligatorias" falla si falla cualquier etapa |
| Artefactos | `evidencia-qa` (JUnit, cobertura, informe de Playwright, auditoría), siempre; `agrotrack-cr` (paquete de entrega), solo si todo pasa |
| Despliegue | **No automatizado.** Hay un Blueprint de Render (`render.yaml`), sin desplegar ⏳ |

**Ejecuciones** (API de GitHub, 13/12/2026): 12 en total · 11 aprobadas · 1 fallida · **91,7 % aprobadas**. La fallida (48707033298) es la primera ejecución de la rama `feature/ci-cd`, la que encontró que Vite servía HTML en una ruta de SQLite. Las ramas `fix/DEF-04-cabeceras` (49189891927) y `fix/DEF-07-prueba-ruta-windows` (49190138648) también pasaron el pipeline. La última (49191025563, PR #1) pasó todas las etapas y publicó los dos artefactos.

**Qué decir:** el pipeline se ganó su lugar desde la primera ejecución: encontró un defecto real y conservó la evidencia aunque falló.

**Capturas:** `50-pipeline-diagrama.png`, `37-github-actions.png`, `38-github-actions-ejecucion.png`, `36-github-pr1-checks.png`

**Pendiente:** ⏳ regla de protección de `main` (C-03, requiere administrador); despliegue continuo.

## 14. Seguridad y despliegue

**Controles verificados** (`07_DESPLIEGUE_SEGURIDAD.md` §6): contraseñas con scrypt y sal, sesión HttpOnly + SameSite=Lax con vencimiento de 24 h, bloqueo tras 20 intentos, aislamiento por productor (HU-12), CSRF por origen, límite de tamaño (DEF-01) y base no descargable. `npm audit`: 0.

**OWASP ZAP (escaneo local preliminar, 13/12/2026)** sobre la app en modo producción en `http://127.0.0.1:3200`, con ZAP 2.17.1 y el procedimiento *baseline* (rastreo y análisis pasivo):

| Alerta | Riesgo | Antes | Después |
| --- | --- | --- | --- |
| Content Security Policy Header Not Set | Media | 1 | 0 |
| Missing Anti-clickjacking Header | Media | 1 | 0 |
| CSP: Failure to Define Directive with No Fallback | Media | 2 | 0 |
| Modern Web Application | Informativa | 1 | 1 (aceptada) |

Altas: 0 antes y después. La corrección está en la rama `fix/DEF-04-cabeceras`, sin combinar.

**Despliegue:** ⏳ no hay URL pública. Las verificaciones D-1 a D-4 y D-7 (HTTPS, redirección, registro detrás del proxy, cookie `Secure`, guion de aceptación) dependen de ella. Render (`render.yaml`) o Railway sirven; Vercel y Netlify no, porque no mantienen un proceso de Express ni el archivo SQLite.

**Qué decir:** no se afirma una certificación; es la verificación de un MVP académico. El escaneo local no evalúa HTTPS, HSTS ni la cookie `Secure`.

**Capturas:** ⏳ C-05 (candado HTTPS) y C-06 (resumen de ZAP sobre el despliegue). Los informes HTML de ZAP local están en la rama `fix/DEF-04-cabeceras` (`docs/evidencias/seguridad/`).

## 15. Métricas finales

| Tipo | Métrica | Valor | Fuente |
| --- | --- | --- | --- |
| Producto | Cobertura de requisitos | 100 % (12/12) | PRUEBAS.md §5 |
| Producto | Casos automatizados aprobados | 99,37 % (157/158) en Windows · 100 % en CI | salidas 01–02 |
| Producto | Cobertura de ramas del servidor | 98,54 % | salidas/01 |
| Producto | Vulnerabilidades en dependencias | 0 | salidas/03 |
| Producto | Alertas altas de ZAP | 0 (local) · ⏳ despliegue | metricas.json |
| Producto | Defectos críticos abiertos | 0 | §9 |
| Producto | Densidad de defectos | 7 DEF ÷ 208 sentencias = 3,4 por cada 100 sentencias* | §9; 06 §2 |
| Proceso | Ejecuciones del pipeline aprobadas | 91,7 % (11/12) | API de GitHub |
| Proceso | Commits de `main` combinados por PR | 0 % (0 de 4) | git log |
| Proceso | PRs con aprobación | 0 de 1 | API de GitHub |
| Proceso | Cambios formalizados | 0 de 5 | 04 |
| Usabilidad | Efectividad · SUS | ⏳ · ⏳ | 01 |
| Gestión | Cumplimiento del WBS | 37 % (15 de 41) al 06/12; ⏳ al cierre | 06 §4 |
| Gestión | EVM (SPI, CPI) | ⏳ sin presupuesto ni horas reales | 06 §5 |

\* 208 es el total de sentencias de `server/` en la medición del 12/12 (06 §1). DEF-04 a DEF-06 agregan código en su rama, así que el denominador cambiará al combinarla.

**Capturas:** `22-cobertura-detalle.png`, `37-github-actions.png`

## 16. Participación individual

Commits en todas las ramas remotas (`git shortlog -sn --remotes=origin`, 30 commits):

| Autor (identidad de git) | Commits |
| --- | --- |
| Isaac Castillo | 18 |
| Idalmy Monge Montero | 5 |
| IsaacCH05 | 4 |
| AndrewDrew20 | 2 |
| Cepm0 | 1 |

Solo en `main`: Idalmy Monge Montero 2, AndrewDrew20 1, Cepm0 1. La gráfica de contribuidores de GitHub muestra solo a Cepm0 y AndrewDrew20, porque cuenta únicamente `main` y los commits de Idalmy no están vinculados a una cuenta de GitHub.

**Aclaraciones**
- El número de commits **no mide todo el aporte**: no cuenta investigación, reuniones, revisión, pruebas manuales, documentos fuera del repositorio ni el tamaño de cada commit.
- ⏳ Confirmar si "Isaac Castillo" e "IsaacCH05" son la misma persona con dos identidades de git.
- Los 4 commits de IsaacCH05 llevan la línea de coautoría de Claude (asistente de IA). Según CR-13 y `PLAN_QA.md` §4, el código generado con IA se revisa y prueba igual que cualquier otro, y su autor debe poder explicarlo.

**Capturas:** `39-github-contribuidores.png`, `31-github-commits.png`, `32-github-commits-qa.png`

## 17. Lecciones aprendidas y conclusiones

**Lecciones con evidencia** (`08_CIERRE.md` §1, borrador para validar en la retrospectiva)
- LA-01: validar la tecnología con un prototipo en la primera semana (PostgreSQL → SQLite).
- LA-02: proteger `main` desde el primer día; hasta el PR #1 no hubo revisión por pares.
- LA-03: las pruebas no deben depender del equipo donde se escribieron (DEF-02 y ahora DEF-07 en Windows).
- LA-04: revisar el diseño contra el entorno de producción antes de desplegar (DEF-03).
- LA-05: pasar toda ampliación por el control de cambios antes de implementarla (animales).
- Propuesta nueva con evidencia de esta medición: la frontera con producción concentró el 44 % de los defectos (§9). Desplegar temprano habría adelantado DEF-03 a DEF-06.

**Conclusiones por objetivo**

| Objetivo | Conclusión que se puede sostener hoy |
| --- | --- |
| OE-1 | ⏳ necesidades no validadas con productores |
| OE-2 | Plan aplicado: 100 % de las historias con casos automatizados |
| OE-3 | Diseño documentado; ⏳ inspección sin firma |
| OE-4 | MVP completo; ⏳ revisión por pares: 0 % de `main` por PR |
| OE-5 | 153/153 Vitest, 98,54 % de ramas, 0 vulnerabilidades, 0 alertas altas en ZAP local; ⏳ ZAP en el despliegue |
| OE-6 | ⏳ sin sesiones |

**Pendiente:** ⏳ LA-06 a LA-08 y las actas.

## 18. Guion de la demo en vivo

**Antes de presentar:** abrir la URL desplegada 5 minutos antes (el plan gratuito de Render tarda en despertar) o levantar la app en la laptop con `npm run build` y `NODE_ENV=production npm start` (`http://localhost:3000`). La app no depende de Internet: no carga fuentes, imágenes ni APIs externas (`README.md`).

| Paso | Acción | Datos para teclear | Qué señalar |
| --- | --- | --- | --- |
| T1 | Crear cuenta y completar *Mi perfil* | Nombre: `Productora Demo` · correo: `demo1@example.com` (cambiar el número si ya existe) · contraseña: `cafe2026demo` · finca: `Finca El Roble` · ubicación: `Naranjo, Alajuela` · área: `5` · teléfono: `8888 8888` | Primero intentar área `-1`: se rechaza (validación del servidor) |
| T2 | *Mis lotes* → nuevo lote | Nombre: `Lote Norte` · cultivo: `Café` · área: `2` · fecha de inicio: hoy · estado: `En producción` | El identificador `AT-…` lo genera el servidor (HU-03) |
| T3 | Registrar cosecha | Tipo: `Cosecha` · fecha: hoy · cantidad: `80` · unidad: `kg` · descripción: `Primera recolección` | Primero intentar cantidad `0`: se rechaza (valores límite) |
| T4 | Registrar insumo | Tipo: `Insumo` · fecha: hoy · insumo: `Abono orgánico` · cantidad: `50` · unidad: `kg` | Aparece en el historial, lo más reciente arriba (HU-08) |
| T5 | *Reportes* → `Lote Norte` → *Generar reporte* → *Descargar .txt* | — | Abrir el archivo: productor, finca, cultivo y el historial en orden cronológico (HU-09, HU-10) |
| Extra | Cerrar sesión, crear otra cuenta y abrir el lote anterior | — | Responde "no encontrado": aislamiento entre productores (HU-12) |

**Plan B si falla la red o la URL**
1. App local en la laptop (comandos de arriba); no necesita red.
2. Botón **Explorar con datos de ejemplo**: crea una cuenta aislada con 3 lotes ficticios en un clic.
3. Sin computadora disponible: recorrer las capturas `10-producto-01` a `10-producto-12` en ese orden.

---

## Checklist de lo que exige la entrega final

| # | Punto | Estado | Evidencia |
| --- | --- | --- | --- |
| 1 | Problema, objetivos y alcance | 🟡 | README; ⏳ primer entregable fuera del repo |
| 2 | Metodología y calendario de sprints | ❌ | Solo historial de Git; 05 §2 vacío |
| 3 | Backlog y criterios Dado/Cuando/Entonces | 🟡 | Matriz 12/12; ⏳ escenarios sin verificar; sin backlog en GitHub |
| 4 | Verificación de requisitos y revisión estática | 🟡 | 03 completo; ⏳ firma y aprobación del PR #1 |
| 5 | Gestión de cambios | 🟡 | CC-01 a CC-05 redactados; 0 aprobados |
| 6 | Estándares | 🟡 | Nomenclatura, errores, BD y seguridad ✅; estilo de código ❌ |
| 7 | Plan de pruebas y pirámide | ✅ | PLAN_QA (borrador) + conteo 39 / 114 / 5 / 9 |
| 8 | Casos y resultados | ✅ | 153/153, 4/5 en Windows (5/5 en CI), 98,54 % de ramas |
| 9 | Defectos y causa raíz | ✅ | 9 registros, Pareto, 5 Porqués de DEF-03 |
| 10 | Trazabilidad de punta a punta | ✅ | Cadena de DEF-03 con archivos y pruebas reales |
| 11 | Pruebas cruzadas | ❌ | Solo plantillas |
| 12 | Validación con usuarios | ❌ | Solo protocolo |
| 13 | Automatización y CI/CD | 🟡 | Pipeline 11/12 aprobadas; sin despliegue automático ni regla en `main` |
| 14 | Seguridad y despliegue | 🟡 | Controles probados; ZAP local 0 altas; ⏳ URL HTTPS |
| 15 | Métricas finales | 🟡 | Producto ✅; proceso parcial; usabilidad y EVM ⏳ |
| 16 | Participación individual | 🟡 | Commits por autor; ⏳ confirmar identidades |
| 17 | Lecciones y conclusiones | 🟡 | LA-01 a LA-05; ⏳ LA-06 a LA-08 y actas |
| 18 | Guion de demo | ✅ | Pasos T1–T5 con datos y plan B |

## Lo que falta hacer antes de presentar (por impacto)

1. **Sesiones con 3 productores** (actividad 1): sin ellas no hay efectividad, SUS ni acta de aceptación (OE-1, OE-6).
2. **Desplegar con HTTPS** (Render o Railway) y repetir D-1 a D-8 y ZAP sobre la URL. Desbloquea la demo en línea, las pruebas cruzadas y C-05/C-06.
3. **Aprobar y combinar el PR #1** con un revisor distinto de `Cepm0`; después, abrir y combinar los PRs de `qa/entrega-final`, `fix/DEF-04-cabeceras` y `fix/DEF-07-prueba-ruta-windows`. Hoy el 0 % de `main` pasó por un PR (OE-4).
4. **Pruebas cruzadas** con el otro grupo (actividad 2).
5. **Aprobar CC-01 a CC-05** con el Product Owner (actividad 4).
6. **Evidencias de Scrum:** fechas, objetivos, minutas y tablero de cada sprint (actividad 5).
7. **Firmar la revisión estática** (03 §7) y pedir a un administrador la regla de `main` (C-03).
8. **Recalcular métricas** (DRE, % de cambios revisados, WBS, EVM con horas reales) y completar las actas de `08_CIERRE.md`.
9. **Confirmar identidades de git** (Isaac Castillo / IsaacCH05) para la diapositiva de participación.
10. Opcional, de bajo costo: Prettier sobre `server/` en un PR sin cambios de lógica (H-02).

## Índice de capturas

| Archivo | Qué muestra | Sección |
| --- | --- | --- |
| `10-producto-01-inicio-sesion.png` | Pantalla de inicio de sesión | 1, 18 |
| `10-producto-02-T1-crear-cuenta.png` | T1: creación de cuenta | 18 |
| `10-producto-03-T1-perfil-finca-guardado.png` | T1: perfil y finca guardados | 18 |
| `10-producto-04-T2-formulario-lote.png` | T2: formulario de lote | 18 |
| `10-producto-05-T2-lote-creado.png` | T2: lote creado con su identificador | 18 |
| `10-producto-06-T3-formulario-cosecha.png` | T3: formulario de cosecha | 18 |
| `10-producto-07-T3-historial-HU08.png` | Historial del lote (HU-08) | 3, 18 |
| `10-producto-08-T5-reporte-trazabilidad.png` | T5: reporte de trazabilidad | 1, 18 |
| `10-producto-09-vista-movil.png` | Vista a 390 px | 8 |
| `10-producto-10-demo-panel.png` | Panel con datos de ejemplo | 18 |
| `10-producto-11-animales-listado.png` | Módulo de animales (CC-02) | 5 |
| `10-producto-12-HU12-lote-ajeno-404.png` | Lote de otro productor: no encontrado (HU-12) | 10, 18 |
| `20-pruebas-vitest.png` | Salida de Vitest con cobertura (153/153) | 7, 8 |
| `21-pruebas-playwright.png` | Informe de Playwright en Windows (4/5, falla DEF-07) | 7, 8 |
| `22-cobertura-detalle.png` | Informe HTML de cobertura del servidor | 8, 15 |
| `30-github-repo.png` | Página principal del repositorio | 1 |
| `31-github-commits.png` | Commits de `main` | 2, 16 |
| `32-github-commits-qa.png` | Commits de `qa/entrega-final` | 2, 16 |
| `33-github-ramas.png` | Ramas del repositorio | 6 |
| `34-github-prs.png` | Lista de PRs (solo el #1) | 4 |
| `35-github-pr1.png` | PR #1 | 4 |
| `36-github-pr1-checks.png` | Checks del PR #1 en verde | 4, 13 |
| `37-github-actions.png` | Historial de ejecuciones de Actions | 13, 15 |
| `38-github-actions-ejecucion.png` | Última ejecución (49191025563) con artefactos | 8, 13 |
| `39-github-contribuidores.png` | Contribuidores de `main` | 16 |
| `40-github-issues.png` | Issues (ninguno) | 3 |
| `50-pipeline-diagrama.png` | Diagrama del pipeline (CI_CD.md) | 13 |
| `51-arquitectura.png` | Diagramas de arquitectura y entidad-relación (ARQUITECTURA.md) | 6 |
| `52-trazabilidad.png` | Matriz de trazabilidad (PRUEBAS.md §5) | 3 |
| `53-defectos.png` | Tabla de defectos de `qa/entrega-final` (PRUEBAS.md §8; sin DEF-04 a DEF-07, que están en ramas sin combinar) | 4, 9 |
