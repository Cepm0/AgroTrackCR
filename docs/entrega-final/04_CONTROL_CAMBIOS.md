# Actividad 4 · Gestión de cambios y refinamiento

**Prioridad:** alta · **WBS:** 1.1.3.2 (registro de control de cambios) · Sustituye la tabla resumida de [PLANTILLAS.md](../PLANTILLAS.md) §7.

## 1. Procedimiento

1. Quien detecta la necesidad redacta la **solicitud** (qué, por qué, quién la pide).
2. El equipo hace el **análisis de impacto** sobre alcance, cronograma, calidad, riesgos, pruebas y documentación.
3. El **Product Owner** decide: aprobado, rechazado o diferido. En un cambio ya implementado, la decisión es una regularización y se dice así.
4. Se actualizan backlog, historias, pruebas y documentos afectados, y se enlaza el commit o PR.
5. Se archiva la evidencia (minuta de la reunión donde se aprobó o captura del mensaje).

Estados: Solicitado · En análisis · Aprobado · Rechazado · Diferido · Implementado · Verificado.

## 2. Registro de cambios

| ID | Fecha solicitud | Cambio | Tipo | Estado | Aprobado por | Fecha aprobación |
| --- | --- | --- | --- | --- | --- | --- |
| CC-01 | | SQLite en lugar de PostgreSQL | Tecnología | Implementado · ⏳ falta aprobación | | |
| CC-02 | 27/10/2026 (commit `6ec1e37`) | Módulo de animales | Alcance (ampliación) | Implementado · ⏳ falta aprobación | | |
| CC-03 | 06/12/2026 (commit `90fa961`) | Pruebas migradas a Vitest + Supertest | Proceso / herramientas | Implementado · ⏳ falta aprobación | | |
| CC-04 | | Refinamiento de historias HU-08 y HU-10 | Requisitos | Implementado · ⏳ confirmar redacción | | |
| CC-05 | | Roles: solo productor en el MVP | Alcance (reducción) | Implementado · ⏳ falta aprobación | | |

## 3. Detalle de cada solicitud

### CC-01 · Base de datos SQLite en lugar de PostgreSQL

| Campo | Contenido |
| --- | --- |
| Solicitante | ⏳ |
| Situación original | El primer entregable (Tabla 3) propone PostgreSQL. |
| Cambio | Usar SQLite embebido mediante `node:sqlite` (archivo `data/agrotrack.sqlite`). |
| Motivo | Que cualquier integrante pueda ejecutar y probar el MVP con `npm ci && npm run dev` sin instalar ni administrar un servidor de base de datos; las pruebas de integración usan una base en memoria, independiente por prueba. |
| Alternativas consideradas | PostgreSQL local (requiere instalación en cada equipo); PostgreSQL en la nube (dependencia de red y credenciales durante el curso). |
| Impacto en alcance | Ninguno: las 12 historias se mantienen. |
| Impacto en calidad | Positivo en mantenibilidad y facilidad de prueba. Negativo en concurrencia (un solo escritor) y en escalabilidad: aceptable para el volumen del MVP. |
| Impacto en despliegue | El alojamiento necesita disco persistente para conservar el archivo; en un plan gratuito sin disco los datos se pierden al reiniciar (ver [07_DESPLIEGUE_SEGURIDAD.md](07_DESPLIEGUE_SEGURIDAD.md)). |
| Impacto en documentos | README, ARQUITECTURA.md §1, ANALISIS_BRECHAS.md §2 (ya actualizados). |
| Riesgo residual | Si el proyecto continuara, migrar a PostgreSQL: las consultas usan SQL estándar y parámetros, por lo que el cambio se limita a la capa de acceso a datos. |
| Decisión | ⏳ Aprobado / Rechazado · fecha · firma del Product Owner |
| Evidencia | ⏳ minuta o captura |

### CC-02 · Ampliación: registro e historial de animales

| Campo | Contenido |
| --- | --- |
| Solicitante | ⏳ (el README indica "solicitud del usuario") |
| Cambio | Nueva sección *Animales*: ficha por animal (especie, raza, sexo, identificación única por productor, estado, peso) e historial de vacunación, desparasitación, revisiones, alimentación, reproducción y traslados, con reporte descargable. |
| Motivo | ⏳ completar con la razón real (p. ej., productores de la APIV con actividad pecuaria además de agrícola). |
| Impacto en alcance | Fuera de las 12 historias originales. Se agregan los casos AN-01 a AN-06. |
| Impacto en cronograma | ⏳ horas invertidas |
| Impacto en calidad | Nuevas tablas `animals` y `animal_events` creadas sin modificar las existentes; pruebas de integración y de navegador propias; la cobertura del servidor se mantiene en 100 % de sentencias. |
| Historias nuevas propuestas | **HU-13** Como productor quiero registrar los animales de mi finca para identificarlos. **HU-14** Como productor quiero anotar los eventos sanitarios y de manejo de cada animal para consultar su historial. **HU-15** Como productor quiero descargar el historial de un animal. ⏳ confirmar con el Product Owner y agregar criterios Dado/Cuando/Entonces. |
| Decisión | ⏳ |
| Evidencia | Commit `6ec1e37`; capturas `10-demo-panel.png` y `11-animales-listado.png` |

### CC-03 · Migración de pruebas de `node:test` a Vitest + Supertest

| Campo | Contenido |
| --- | --- |
| Cambio | Las pruebas iniciales (`tests/api.test.js`, `tests/validation.test.js`, `tests/animals.test.js`) se reemplazaron por `tests/unit/` y `tests/integration/` con Vitest y Supertest. |
| Motivo | Alinear el proyecto con las herramientas comprometidas en el primer entregable y obtener cobertura con V8. |
| Impacto | Solo pruebas y pipeline; de 3 archivos a 153 casos automatizados de Vitest. |
| Decisión | ⏳ |
| Evidencia | Commit `90fa961` |

### CC-04 · Refinamiento de historias de usuario

⏳ **Revisar con el equipo:** estas diferencias se deducen del README y del código. Agregar aquí cualquier otra modificación de historias que se haya acordado en los sprints.

| Historia | Redacción o criterio original | Cómo quedó | Motivo |
| --- | --- | --- | --- |
| HU-08 | Historial cronológico del lote | El historial en pantalla muestra primero lo más reciente; el reporte ordena de lo más antiguo a lo más reciente | En pantalla interesa lo último; un reporte de trazabilidad se lee como una secuencia |
| HU-10 | Descargar el reporte (⏳ ¿PDF?) | Descarga de texto `.txt` UTF-8; no es PDF ni certificación oficial | Evitar dependencias de generación de PDF en el MVP; el contenido es el mismo |
| HU-02 | ⏳ | Perfil obligatorio antes de registrar lotes y animales | Todo lote debe quedar asociado a una finca |
| | | | |

Cada fila se actualiza también en el backlog (GitHub Projects o el tablero que usen) y en la matriz de [PRUEBAS.md](../PRUEBAS.md) §5.

### CC-05 · Roles limitados al productor

| Campo | Contenido |
| --- | --- |
| Situación original | WBS 1.4.1.3 menciona "autenticación y roles". |
| Cambio | El MVP implementa un único rol (productor). No hay administrador de la APIV. |
| Motivo | Ninguna de las 12 historias define acciones para otro rol. |
| Impacto | Sin impacto en las historias; queda como mejora futura. |
| Decisión | ⏳ |

## 4. Evidencia que hay que conservar

- Minuta o captura de la reunión en la que el Product Owner aprobó cada cambio (`docs/evidencias/scrum/`).
- Enlaces a los commits mencionados.
- Backlog actualizado (captura C-07).
