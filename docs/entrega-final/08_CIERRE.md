# Actividad 8 · Cierre del proyecto

**Prioridad:** alta · **WBS:** 1.8 · Se completa al final, con los resultados de las actividades 1 a 7.

## 1. Lecciones aprendidas

Las filas iniciales salen del historial del repositorio y de las actividades de cierre; **el equipo debe revisarlas, corregirlas y agregar las propias** en la retrospectiva final.

| # | Área | Situación | Impacto | Lección / recomendación |
| --- | --- | --- | --- | --- |
| LA-01 | Tecnología | PostgreSQL complicaba ejecutar el proyecto en todos los equipos y se cambió a SQLite (CC-01) | Positivo para pruebas; limita la persistencia en alojamientos gratuitos | Validar la tecnología con un prototipo en la primera semana y registrar el cambio en cuanto se decide, no al final |
| LA-02 | Gestión de configuración | Los primeros commits se hicieron directamente en `main`, sin revisión | No hubo evidencia de revisión por pares hasta el PR #1 | Proteger `main` desde el día uno y trabajar con PR |
| LA-03 | Pruebas | Una prueba dependía de una ruta fija de otra computadora (DEF-02) | Falso fallo en otros equipos | Las pruebas no deben depender del equipo donde se escribieron; el CI lo detecta |
| LA-04 | Despliegue | El control de origen funcionaba en local pero habría bloqueado el registro detrás de HTTPS (DEF-03) | Lo encontró la revisión estática antes del despliegue | Revisar el diseño contra el entorno real de producción antes de desplegar |
| LA-05 | Alcance | El módulo de animales se agregó fuera de las 12 historias (CC-02) | Más trabajo y pruebas no planificadas | Pasar toda ampliación por el control de cambios antes de implementarla |
| LA-06 | Validación | Las sesiones con productores quedaron para el final | ⏳ | ⏳ |
| LA-07 | Trabajo entre grupos | ⏳ (pruebas cruzadas) | | |
| LA-08 | Scrum | ⏳ (retrospectivas) | | |

## 2. Conclusiones (borrador para el informe final)

Redactar en párrafos, una por objetivo específico, citando la métrica que la respalda ([06_METRICAS.md](06_METRICAS.md)).

| Objetivo | Conclusión | Evidencia |
| --- | --- | --- |
| OE-1 Requisitos | ⏳ ¿Se validaron las necesidades con productores? | Entrevistas, actividad 1 |
| OE-2 Plan de QA | El plan se aplicó con 100 % de historias cubiertas por casos automatizados | PRUEBAS.md §5 |
| OE-3 Diseño | ⏳ Diseño inspeccionado y aprobado | 03_REVISION_ESTATICA.md |
| OE-4 MVP con revisión por pares | ⏳ % de cambios revisados | 06 §3 |
| OE-5 Verificación | 158/158 casos automatizados, 98,54 % de ramas, 0 vulnerabilidades conocidas; ⏳ ZAP | 06 §1 |
| OE-6 Validación | ⏳ efectividad y SUS | 01 §7 |

## 3. Acta de aceptación del MVP ⏳

| Campo | Valor |
| --- | --- |
| Proyecto | AgroTrack CR |
| Objeto | MVP versión ___ (commit ___), URL ___ |
| Fecha | |
| Participantes | Product Owner ___, equipo ___, representantes de productores (P1, P2, P3) |
| Historias aceptadas | |
| Historias rechazadas y motivo | |
| Cambios aprobados incluidos | CC-01 a CC-05 |
| Defectos abiertos y severidad | |
| Cumplimiento de criterios de liberación | Cobertura de requisitos ___ % · casos aprobados ___ % · defectos críticos abiertos ___ · alertas altas de ZAP ___ · tareas sin ayuda ___ % |
| Decisión | Aceptado / Aceptado con observaciones / Rechazado |
| Observaciones | |
| Firmas | |

## 4. Acta de cierre del proyecto ⏳

| Campo | Valor |
| --- | --- |
| Proyecto | AgroTrack CR · Pruebas de Aseguramiento de la Calidad del Software, ULACIT |
| Gerente del proyecto | |
| Patrocinador / Product Owner | |
| Fecha de inicio · fecha de cierre | 26/10/2026 (primer commit) · |
| Objetivo general | |
| Entregables completados | Ver ANALISIS_BRECHAS.md actualizado |
| Entregables no completados y motivo | |
| Cumplimiento del cronograma | ___ % de entregables del WBS (06 §4); SPI ___ |
| Cumplimiento del costo | CPI ___ |
| Calidad | Resumen de 06 §1 y §6 |
| Cambios aprobados | CC-01 a CC-05 |
| Riesgos materializados | |
| Lecciones aprendidas | Sección 1 de este documento |
| Transferencia | Repositorio, manual de usuario, manual técnico (README, ARQUITECTURA.md, openapi.yaml), URL desplegada |
| Liberación del equipo | |
| Aprobación de cierre | Firmas del gerente y del patrocinador |

## 5. Estructura del informe final (APA 7)

1. Portada · resumen · índice
2. Introducción y contexto (APIV, problema de trazabilidad)
3. Objetivos (general y OE-1 a OE-6)
4. Marco de calidad: ISO/IEC 25010 y estrategia de pruebas ([PLAN_QA.md](../PLAN_QA.md))
5. Requisitos y gestión de cambios ([04_CONTROL_CAMBIOS.md](04_CONTROL_CAMBIOS.md))
6. Diseño de la solución ([ARQUITECTURA.md](../ARQUITECTURA.md))
7. Verificación: estática ([03](03_REVISION_ESTATICA.md)), dinámica ([PRUEBAS.md](../PRUEBAS.md)), CI/CD ([CI_CD.md](../CI_CD.md)), seguridad ([07](07_DESPLIEGUE_SEGURIDAD.md))
8. Validación con usuarios ([01](01_VALIDACION_USUARIOS.md)) y pruebas cruzadas ([02](02_PRUEBAS_CRUZADAS.md))
9. Gestión del proyecto con Scrum ([05](05_EVIDENCIAS_SCRUM.md))
10. Métricas finales ([06](06_METRICAS.md))
11. Lecciones aprendidas y conclusiones
12. Referencias (ISO/IEC 25010:2023, OWASP ZAP, documentación de Vitest, Supertest y Playwright, Scrum Guide 2020)
13. Anexos: actas, capturas, informes de ZAP, cuestionarios

## 6. Presentación (guion de 10–12 diapositivas)

| # | Diapositiva | Contenido | Evidencia a mostrar |
| --- | --- | --- | --- |
| 1 | Portada | Proyecto, equipo, curso | |
| 2 | Problema y solución | Trazabilidad para productores de la APIV | `08-T5-reporte-trazabilidad.png` |
| 3 | Alcance y cambios | 12 historias + animales; CC-01 a CC-05 | Tabla de cambios |
| 4 | Arquitectura | React · Express · SQLite | Diagrama de ARQUITECTURA.md |
| 5 | Estrategia de QA | Niveles, técnicas, herramientas | Mapa de PLAN_QA.md |
| 6 | CI/CD | Pipeline con evidencias | Diagrama de CI_CD.md; captura C-04 |
| 7 | Verificación estática | Listas de chequeo, DEF-03 | 03 §6 |
| 8 | Resultados de pruebas | 158/158, cobertura, defectos | 06 §1–2 |
| 9 | Seguridad | Controles + ZAP antes/después | 07 §5–6 |
| 10 | Validación con usuarios | Efectividad, SUS, citas | 01 §7 |
| 11 | Demo en vivo | T1–T5 en la URL desplegada | (respaldo: capturas 01–09) |
| 12 | Lecciones y cierre | 3 lecciones principales; aceptación | Sección 1 |
