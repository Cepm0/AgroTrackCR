# Plan de ejecución de las actividades pendientes · AgroTrack CR

Plan para cerrar las ocho actividades pendientes del proyecto en el orden de prioridad acordado. Cada actividad tiene un documento propio en esta carpeta con el procedimiento, las plantillas que hay que completar y la evidencia que se debe conservar.

**Regla de oro:** ningún documento se completa con datos inventados. Lo que depende de personas (productores, otro grupo, el Product Owner, el profesor) queda en blanco hasta que ocurra, y se marca con `⏳ pendiente`.

## 1. Resumen y estado

| # | Actividad | Prioridad | Documento | Responsable | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 | Validación con usuarios finales | Muy alta | [01_VALIDACION_USUARIOS.md](01_VALIDACION_USUARIOS.md) | | ⏳ Protocolo listo; faltan las 3 sesiones |
| 2 | Pruebas cruzadas entre grupos | Muy alta | [02_PRUEBAS_CRUZADAS.md](02_PRUEBAS_CRUZADAS.md) | | ⏳ Plantillas listas; falta el informe del otro grupo |
| 3 | Verificación estática y revisión por pares | Alta | [03_REVISION_ESTATICA.md](03_REVISION_ESTATICA.md) | | 🟡 Revisión preparada con 2 defectos corregidos; falta la firma del revisor y aprobar el PR #1 |
| 4 | Gestión de cambios y refinamiento | Alta | [04_CONTROL_CAMBIOS.md](04_CONTROL_CAMBIOS.md) | | 🟡 Solicitudes redactadas; falta la aprobación |
| 5 | Evidencias de Scrum | Alta | [05_EVIDENCIAS_SCRUM.md](05_EVIDENCIAS_SCRUM.md) | | ⏳ Estructura lista; faltan grabaciones y minutas |
| 6 | Métricas finales | Alta | [06_METRICAS.md](06_METRICAS.md) | | 🟡 Métricas de producto calculadas; faltan las de proceso y usabilidad |
| 7 | Despliegue y seguridad | Media-alta | [07_DESPLIEGUE_SEGURIDAD.md](07_DESPLIEGUE_SEGURIDAD.md) | | 🟡 App preparada para proxy HTTPS; falta desplegar y ejecutar ZAP |
| 8 | Cierre del proyecto | Alta | [08_CIERRE.md](08_CIERRE.md) | | ⏳ Estructura y borradores listos |

## 2. Dependencias y orden

Algunas actividades alimentan a otras, así que el orden de ejecución no es exactamente el de prioridad:

```mermaid
flowchart LR
  A3["3 · Revisión estática<br/>y aprobar PR #1"] --> A7["7 · Desplegar<br/>+ HTTPS + ZAP"]
  A7 --> A1["1 · Validación con<br/>3 productores"]
  A7 --> A2["2 · Pruebas cruzadas<br/>(el otro grupo usa la URL)"]
  A4["4 · Control de cambios"] --> A8
  A5["5 · Evidencias Scrum"] --> A6["6 · Métricas"]
  A1 --> A6
  A2 --> A6
  A6 --> A8["8 · Cierre"]
```

- **Desplegar primero (7)** desbloquea las sesiones con productores (1) y le da al otro grupo una URL estable para sus pruebas (2). Si el despliegue se atrasa, las sesiones pueden hacerse en una laptop con `npm run dev`; se anota en el informe.
- **Aprobar el PR #1 (3)** antes de desplegar, para que la versión desplegada sea la que pasó el pipeline.
- **Métricas (6)** se cierran al final porque usan resultados de 1, 2 y 5.

## 3. Cronograma propuesto

Ajustar las fechas a la fecha de entrega del curso.

| Bloque | Actividades | Entregable verificable |
| --- | --- | --- |
| Día 1 | 3 (revisar y aprobar PR #1), 4 (aprobar cambios) | PR #1 combinado con aprobación; CC-01 a CC-05 firmados |
| Día 2 | 7 (desplegar, HTTPS, ZAP); 5 (recopilar grabaciones y minutas) | URL pública en HTTPS; informe de ZAP en `docs/evidencias/seguridad/` |
| Días 3–4 | 1 (3 sesiones con productores); 2 (intercambio con el otro grupo) | 3 registros de sesión + cuestionarios; informe cruzado recibido y enviado |
| Día 5 | 2 (corregir y reprobar defectos recibidos); 6 (métricas) | Defectos en estado Verificado; tabla de métricas completa |
| Día 6 | 8 (lecciones, actas, informe final, presentación) | Acta de aceptación y de cierre firmadas; informe y presentación |

## 4. Evidencias y capturas

Toda evidencia va en `docs/evidencias/`, con un nombre que diga qué prueba:

```
docs/evidencias/
├── capturas/            # generadas con `npm run evidencias` (flujo T1–T5, animales, HU-12)
├── revision/            # capturas del PR #1 aprobado, checks en verde, comentarios de revisión
├── ci/                  # capturas de GitHub Actions y artefacto evidencia-qa descargado
├── despliegue/          # URL en HTTPS, candado del navegador, cabeceras, variables configuradas (sin secretos)
├── seguridad/           # informes de OWASP ZAP (HTML/JSON) antes y después de correcciones
├── usuarios/            # cuestionarios escaneados o exportados (sin nombres reales sin consentimiento)
├── cruzadas/            # informe recibido del otro grupo, informe enviado, capturas de repruebas
└── scrum/               # minutas, capturas del tablero y enlaces a grabaciones
```

**Convención de nombres:** `AAAA-MM-DD_actividad_descripcion.png`, por ejemplo `2026-12-13_revision_pr1-aprobado.png`.

### Capturas manuales que no se pueden automatizar

| # | Captura | Actividad | Dónde |
| --- | --- | --- | --- |
| C-01 | PR #1 con la aprobación de un integrante distinto del autor | 3 | GitHub → Pull requests → #1 → *Files changed* → *Review changes* |
| C-02 | Pestaña *Checks* del PR con "Verificaciones obligatorias" en verde | 3 | GitHub → PR #1 → *Checks* |
| C-03 | Regla de rama para `main` (si un administrador la activa) | 3 | Settings → Rules → Rulesets |
| C-04 | Ejecución de Actions y artefactos `evidencia-qa` y `agrotrack-cr` | 3, 6 | GitHub → Actions |
| C-05 | Aplicación desplegada con el candado HTTPS visible | 7 | Navegador |
| C-06 | Resumen del informe de OWASP ZAP | 7 | `docs/evidencias/seguridad/` |
| C-07 | Tablero de GitHub Projects o Trello con cada sprint | 5 | Tablero del equipo |
| C-08 | Productor ejecutando una tarea (solo con consentimiento; si no, captura de la pantalla sin rostro) | 1 | Sesión de usabilidad |
| C-09 | Informe de defectos recibido del otro grupo | 2 | Correo o Issues |
| C-10 | Issue de cada defecto con el commit que lo corrige | 2 | GitHub → Issues |

## 5. Commits pequeños

Una tarea terminada = un commit. Mensajes en español, en imperativo, con el ID que corresponda:

```
Registrar CC-01 aprobado (SQLite en lugar de PostgreSQL)
Agregar informe de OWASP ZAP previo a correcciones
Corregir DEF-04: cabecera Content-Security-Policy
Registrar sesión de usabilidad P1
```

Trabajar en ramas (`qa/...`, `fix/DEF-xx`) y combinar con un pull request revisado por otra persona del equipo; eso mismo es evidencia de la actividad 3 (OE-4 exige el 100 % de cambios revisados).

## 6. Definición de terminado por actividad

| # | Se considera terminada cuando… |
| --- | --- |
| 1 | Hay ≥ 3 sesiones registradas, la tasa de éxito y el puntaje SUS están calculados y el acta de aceptación está firmada por el Product Owner |
| 2 | Cada defecto recibido está en estado Verificado o Rechazado con justificación, y el informe enviado al otro grupo está archivado |
| 3 | Las 4 listas de chequeo tienen revisor y fecha, y el PR #1 está aprobado por alguien distinto del autor |
| 4 | Cada cambio tiene solicitud, análisis de impacto, decisión y aprobación |
| 5 | Cada sprint tiene objetivo, resultado, impedimentos, acciones de mejora y enlaces a evidencias |
| 6 | La tabla de métricas no tiene celdas en blanco y cada valor indica de dónde salió |
| 7 | Hay una URL HTTPS funcionando y un informe de ZAP sin alertas altas abiertas |
| 8 | Lecciones aprendidas, acta de aceptación, acta de cierre, informe final y presentación entregados |
