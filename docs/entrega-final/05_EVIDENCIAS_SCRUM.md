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

## 2. Resumen por sprint ⏳ pendiente

Completar una fila por sprint con las fechas reales del cronograma de 15 semanas.

| Sprint | Fechas | Objetivo | Historias comprometidas | Historias terminadas | % cumplimiento | Impedimentos | Acciones de mejora | Evidencias |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |

**% cumplimiento** = historias terminadas ÷ historias comprometidas × 100 (o puntos, si se estimó en puntos).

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
