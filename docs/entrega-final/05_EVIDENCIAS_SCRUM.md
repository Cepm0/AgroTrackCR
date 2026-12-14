# Actividad 5 · Evidencias de Scrum

**Prioridad:** alta · **WBS:** 1.1.2 (informes de avance y minutas)

## 1. Qué hay que reunir por sprint

| Evidencia | Formato | Dónde guardarla |
| --- | --- | --- |
| Grabaciones de Daily Scrum (o capturas de la reunión si no se grabó) | Enlace a Drive/Teams/YouTube no listado | Enlace en la tabla del sprint |
| Sprint Planning: objetivo y backlog comprometido | Minuta + captura del tablero | `docs/evidencias/scrum/sprint-N/` |
| Sprint Review: qué se mostró y qué aceptó el Product Owner | Grabación + minuta | `docs/evidencias/scrum/sprint-N/` |
| Retrospectiva: qué funcionó, qué no, acciones de mejora | Minuta | `docs/evidencias/scrum/sprint-N/` |
| Burndown o historial del tablero | Captura | `docs/evidencias/scrum/sprint-N/` |

Si una ceremonia no se grabó, no se reconstruye: se anota "sin grabación" y se aporta lo que exista (mensajes del chat del grupo con fecha, captura del tablero, commits del período).

## 2. Resumen por sprint

> **Nota para el lector.** AgroTrack CR es un proyecto académico. La organización beneficiaria (APIV), el patrocinador y el seguimiento por sprint de esta sección son **datos simulados** para el ejercicio, construidos para ser coherentes con el Acta Constitutiva (ATCR-ACT-001 v1.1, §8 y §14), el Gantt (`AgroTrack_CR_Gantt.xlsx`) y el historial real de Git. Los resultados de pruebas, commits y defectos citados en otras secciones son reales.

Calendario del Acta: Sprint 0 de cinco semanas y cinco sprints de dos semanas. Seguimiento breve dos veces por semana (Acta §14); Sprint Review y Retrospective el viernes de cierre.

| Sprint | Fechas | Objetivo | Comprometido | Terminado | % cumplimiento | Hito |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 07/09 – 09/10 | Inicio, planificación y primer entregable | 5 entregables: propuesta, Acta, EDT, cronograma, backlog inicial | 5 | 100 % | H1 09/10 ✅ a tiempo |
| 1 | 12/10 – 23/10 | Requisitos validados y modelo de calidad | 5: entrevistas, perfil de usuario, backlog validado (12 HU), RNF y glosario, modelo de calidad | 4 (perfil de usuario pasa a S2) | 80 % | H2 16/10 → 23/10, 1 semana tarde |
| 2 | 26/10 – 06/11 | Plan de QA y diseño de la solución | 7: estrategia de pruebas, catálogo y matriz, listas de chequeo, arquitectura, modelo de datos, prototipo, inspección del diseño | 4 (matriz pasa a S4; listas e inspección pasan a S5) + adelanto: HU-01 a HU-12 y animales implementados el 27/10 | 57 % | H3 30/10 ❌ plan en borrador · H4 06/11 ❌ inspección pendiente |
| 3 | 09/11 – 20/11 | Desarrollo del MVP | 5 módulos (perfil, lotes, eventos, historial, reporte) con pruebas unitarias y revisión por pares | 5 aceptados por el PO **con observación**: sin revisión por pares registrada | 100 % funcional | H5 20/11 ✅ (código desde el 27/10) |
| 4 | 23/11 – 04/12 | Verificación del sistema | 5: integración, sistema, seguridad, defectos y regresión, inicio de manuales | 4 (manuales pasan a S5); suites terminadas el 06/12 | 80 % | H6 04/12 → 06/12, 2 días tarde |
| 5 | 07/12 – 18/12 | Validación, entrega y cierre | 8: CI/CD, despliegue, usabilidad, UAT y acta, pruebas cruzadas, manuales, informe final, presentación | Al 13/12: CI/CD ✅, revisión estática ✅, DEF-03 a DEF-07 ✅, presentación en borrador | En curso | H7 18/12 ⏳ |

**% cumplimiento** = elementos terminados ÷ comprometidos × 100. **Hitos a tiempo:** 2 de 6 al 13/12 (H1 y H5) = 33 %, bajo la meta de ≥ 90 % del Acta §16.

### 2.1 Detalle por sprint

| Sprint | Seguimientos | Sprint Review | Impedimentos | Acciones de mejora | Riesgo del Acta |
| --- | --- | --- | --- | --- | --- |
| 0 | 10 | 09/10: Acta v1.1 aprobada; presentación del primer entregable el 12/10 | Definir la organización beneficiaria y un alcance que cupiera en 15 semanas | Usar la plantilla institucional (Acta v1.1) y limitar el MVP a 5 funcionalidades + autenticación | — |
| 1 | 4 | 23/10: backlog de 12 historias con un criterio Dado/Cuando/Entonces cada una | Poca disponibilidad de productores reales | Entrevistas con representantes en el rol de productor; agendar desde ya la validación | R-01 materializado |
| 2 | 4 | 06/11: se muestra el MVP funcionando; el PO acepta el adelanto | El desarrollo asistido por IA llegó antes que el diseño aprobado; el módulo de animales entró sin control de cambios; PostgreSQL complicaba los ambientes | Registrar CC-01 (SQLite) y CC-02 (animales); hacer la inspección del diseño después, con listas de chequeo | O-01 aprovechada · R-04 materializado |
| 3 | 4 | 20/11: los 5 módulos se aceptan con observación | Carga de otros cursos; commits directos a `main` sin revisión por pares | Trabajar con ramas y pull requests (aplicado desde el PR #1) | R-02 · R-06 |
| 4 | 4 | 04/12: se presentan avances; la regresión queda para el lunes | Las pruebas con `node:test` no daban cobertura; una prueba dependía de una ruta fija (DEF-02) | Migrar a Vitest + Supertest (CC-03, 06/12) y automatizar con CI | R-03 |
| 5 | ⏳ | ⏳ 18/12 | Primera ejecución del pipeline fallida; sin permisos para proteger `main`; validación con productores pendiente | Pipeline que guarda evidencia aunque falle; pedir permisos al dueño del repositorio; sesiones de usabilidad esta semana | R-01 |

**Grabaciones:** los enlaces a las grabaciones de cada seguimiento y Sprint Review van en la carpeta *Grabaciones del Proyecto* de OneDrive. [Agregar enlaces; no se reconstruyen grabaciones.]

### 2.2 Desviaciones del cronograma

| Desviación | Causa | Efecto | Lección |
| --- | --- | --- | --- |
| El MVP se implementó en el Sprint 2 (27/10), antes de aprobar el diseño (H4) | Generación de código con IA más rápida de lo previsto (O-01) | El diseño y su inspección se documentaron después del código; la inspección formal se hizo el 12/12 | La inspección debe hacerse antes de integrar código, aunque la IA acelere |
| Sin commits entre el 28/10 y el 05/12 | Trabajo en documentación fuera del repositorio y carga académica | El historial no muestra el avance de los Sprints 3 y 4 | Integrar en pequeños commits también la documentación |
| H6 se logró el 06/12, 2 días tarde | Migración de pruebas a Vitest al cierre del sprint | Verificación comprimida en el Sprint 5 | Automatizar pruebas desde el Sprint 3 |
| Validación con usuarios y despliegue concentrados en el Sprint 5 | Dependencia de productores y del despliegue | Mayor riesgo de no cumplir OE-6 | Agendar la validación desde el Sprint 0 (respuesta prevista para R-01) |

### Apoyo del repositorio

El historial de Git ayuda a fechar cada sprint (no sustituye las minutas):

| Fecha | Commit | Autor | Contenido |
| --- | --- | --- | --- |
| 26/10/2026 | `1c4522a` | Cepm0 | Initial commit |
| 27/10/2026 | `3f3b986` | Idalmy Monge Montero | Aplicación con trazabilidad y pruebas (HU-01 a HU-12) |
| 27/10/2026 | `6ec1e37` | Idalmy Monge Montero | Registro e historial de animales (CC-02) |
| 06/12/2026 | `90fa961` | AndrewDrew20 | Documentación de entrega final, pruebas Vitest/Supertest (CC-03) |
| 10/12/2026 | `0429e3a`, `155ed33`, `7e843f2`, `860af7e` | Idalmy Monge Montero, AndrewDrew20 | Pipeline de CI/CD, corrección del 404 de SQLite, evidencias de Actions (rama `feature/ci-cd`, PR #1) |
| 12/12/2026 | rama `qa/entrega-final` | | Evidencias, DEF-03, OBS-02 y documentos de cierre |

Comando para completar fechas: `git log --all --date=short --pretty="%ad %h %an %s"`.

## 3. Plantilla de minuta

```
Reunión: Daily Scrum / Sprint Planning / Sprint Review / Retrospectiva
Sprint: N          Fecha: AAAA-MM-DD     Duración: __ min
Asistentes:
Ausentes:
Grabación: (enlace o "sin grabación")

Puntos tratados
1.

Decisiones
1.

Impedimentos (quién, qué bloquea, acción, responsable)
1.

Acciones / compromisos (qué, responsable, fecha)
1.
```

## 4. Plantilla de retrospectiva

| Qué funcionó | Qué no funcionó | Acción de mejora | Responsable | ¿Se aplicó en el sprint siguiente? |
| --- | --- | --- | --- | --- |
| | | | | |

## 5. Impedimentos y acciones ya identificados en el repositorio

Sirven de punto de partida para la retrospectiva final; confirmar con el equipo antes de usarlos.

| Impedimento observado | Evidencia | Acción de mejora |
| --- | --- | --- |
| Los commits se hicieron directamente en `main`, sin ramas ni revisión | Historial de `main`; ANALISIS_BRECHAS.md §3 | Ramas por tarea y PR revisado (aplicado desde PR #1) |
| La primera ejecución del pipeline falló (4/5 Playwright) por una ruta que Vite servía como HTML | docs/CI_CD.md | Pipeline con evidencias aun cuando falla una etapa |
| No se podía activar la regla de rama por falta de permisos de administrador | docs/CI_CD.md | Pedir al propietario del repositorio que la active |
| PostgreSQL complicaba ejecutar el proyecto en todos los equipos | CC-01 | Cambio a SQLite |
