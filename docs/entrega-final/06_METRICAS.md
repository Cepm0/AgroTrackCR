# Actividad 6 · Métricas finales

**Prioridad:** alta · **WBS:** 1.3.1 (modelo de calidad y métricas) · Basado en ISO/IEC 25010 y en los criterios de liberación de [PLAN_QA.md](../PLAN_QA.md) §3.3.

Cada valor indica su fuente. Los valores marcados ⏳ dependen de otras actividades y se completan al cerrarlas; no se estiman.

## 1. Métricas del producto

Medición del 12/12/2026 sobre la rama `qa/entrega-final` (Linux, Node.js 22.23, Chromium headless 156). Reproducible con `npm run test:coverage`, `npm run test:e2e`, `npm audit` y `npm run build`.

| Característica ISO 25010 | Métrica | Fórmula | Valor | Meta | Fuente |
| --- | --- | --- | --- | --- | --- |
| Adecuación funcional | Cobertura de requisitos | historias con ≥ 1 caso ÷ historias × 100 | **100 %** (12/12; más AN-01 a AN-06) | 100 % | [PRUEBAS.md](../PRUEBAS.md) §5 |
| Adecuación funcional | Casos automatizados aprobados | aprobados ÷ ejecutados × 100 | **100 %** (158/158) | ≥ 90 % | Vitest 39 unitarias + 114 integración; Playwright 5 |
| Mantenibilidad | Cobertura de sentencias del servidor | V8 | **100 %** (208/208) | — | `npm run test:coverage` |
| Mantenibilidad | Cobertura de ramas del servidor | V8 | **98,54 %** (203/206) | ≥ 80 % | `npm run test:coverage` |
| Mantenibilidad | Cobertura de funciones del servidor | V8 | **100 %** (42/42) | — | `npm run test:coverage` |
| Seguridad | Vulnerabilidades conocidas en dependencias | `npm audit` | **0** | 0 altas/críticas | `npm audit` |
| Seguridad | Alertas del escaneo dinámico | OWASP ZAP baseline | ⏳ | 0 altas | Actividad 7 |
| Seguridad | Controles de acceso probados | casos IT-SEG + HU-12 navegador | 9 IT-SEG + 1 navegador + IT-DEP-01..05 | — | PRUEBAS.md §5 |
| Fiabilidad | Defectos críticos abiertos | conteo | **0** | 0 | PRUEBAS.md §8 |
| Usabilidad | Efectividad (tareas sin ayuda) | ver actividad 1 | ⏳ | ≥ 80 % | [01_VALIDACION_USUARIOS.md](01_VALIDACION_USUARIOS.md) |
| Usabilidad | Satisfacción (SUS) | promedio | ⏳ | ≥ 68 | Actividad 1 |
| Usabilidad | Vista móvil sin desbordamiento | prueba a 390 px | **Aprobada** | — | Playwright; `09-vista-movil.png` |
| Portabilidad | Compilación de producción | `npm run build` | **Aprobada** | — | Vite |

La cobertura por líneas no se usa como indicador: cada ruta está en una sola línea larga (H-02 en [03_REVISION_ESTATICA.md](03_REVISION_ESTATICA.md)), así que una línea "cubierta" puede tener ramas sin ejecutar.

## 2. Defectos

| Indicador | Fórmula | Valor actual | Fuente |
| --- | --- | --- | --- |
| Defectos registrados | conteo | 4 (DEF-01, DEF-02, DEF-03, OBS-02) + OBS-01 abierta | PRUEBAS.md §8 |
| Por severidad | conteo | Alta 1 · Media 1 · Baja 2 (+ OBS-01 baja) | PRUEBAS.md §8 |
| Por origen | conteo | Pruebas automatizadas 2 · Revisión estática 2 · Exploración 1 | PRUEBAS.md §8; 03 |
| Corregidos y reprobados | conteo | 4 de 4 | PRUEBAS.md §8 |
| Defectos de pruebas cruzadas | conteo | ⏳ | [02_PRUEBAS_CRUZADAS.md](02_PRUEBAS_CRUZADAS.md) |
| Defectos de usabilidad | conteo | ⏳ | Actividad 1 |
| Eficiencia de eliminación de defectos (DRE) | defectos encontrados por el equipo ÷ (equipo + otro grupo + usuarios) × 100 | ⏳ | Al cerrar 1 y 2 |
| Tiempo medio de corrección | promedio (fecha cierre − fecha registro) | ⏳ | Issues de GitHub |
| Densidad de defectos | defectos ÷ sentencias del servidor × 100 | 4 ÷ 208 = **1,9 por cada 100 sentencias** (actualizar con 1 y 2) | Cobertura V8 |

## 3. Métricas del proceso

| Indicador | Fórmula | Valor | Fuente |
| --- | --- | --- | --- |
| Cambios revisados por pares (OE-4) | commits combinados mediante PR aprobado ÷ commits totales × 100 | ⏳ (antes del PR #1: 0 %) | GitHub → Pull requests |
| Ejecuciones del pipeline aprobadas | aprobadas ÷ totales × 100 | ⏳ | GitHub → Actions |
| Cumplimiento de sprints | historias terminadas ÷ comprometidas × 100, por sprint | ⏳ | [05_EVIDENCIAS_SCRUM.md](05_EVIDENCIAS_SCRUM.md) |
| Impedimentos resueltos | resueltos ÷ registrados × 100 | ⏳ | Actividad 5 |
| Cambios formalizados | cambios con aprobación ÷ cambios identificados | 0 de 5 (⏳) | [04_CONTROL_CAMBIOS.md](04_CONTROL_CAMBIOS.md) |

## 4. Cumplimiento del cronograma (entregables del WBS)

Conteo de [ANALISIS_BRECHAS.md](../ANALISIS_BRECHAS.md) §3 al 6/12/2026: **41 entregables** — 15 cumplidos (37 %), 12 parciales, 14 pendientes (11 de ellos dependen de actividades del equipo). Actualizar ese documento al terminar las actividades 1–8 y recalcular:

| Corte | Cumplidos | Parciales | Pendientes | % cumplidos |
| --- | --- | --- | --- | --- |
| 06/12/2026 | 15 | 12 | 14 | 37 % |
| Cierre | ⏳ | ⏳ | ⏳ | ⏳ |

**Hitos a tiempo** (Acta §16): 2 de 6 al 13/12 (H1 y H5) = **33 %**; meta ≥ 90 %. Detalle en [05_EVIDENCIAS_SCRUM.md](05_EVIDENCIAS_SCRUM.md) §2.

## 5. Valor ganado (EVM)

Línea base del Acta Constitutiva §18: BAC = **USD 7,200** (480 h × USD 15, tarifa académica de referencia, sin contingencia), distribuido en proporción a las semanas de cada sprint. **El avance real y las horas son datos simulados** para el ejercicio académico, coherentes con el seguimiento de [05_EVIDENCIAS_SCRUM.md](05_EVIDENCIAS_SCRUM.md) §2. El corte del 13/12 prorratea la mitad del Sprint 5 en el PV.

| Corte | Fecha | PV acumulado (USD) | Avance real | EV (USD) | Horas del sprint | AC acumulado (USD) | SV | CV | SPI | CPI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sprint 0 | 09/10 | 2,400 | 33 % | 2,400 | 150 | 2,250 | 0 | 150 | 1.00 | 1.07 |
| Sprint 1 | 23/10 | 3,360 | 44 % | 3,168 | 60 | 3,150 | −192 | 18 | 0.94 | 1.01 |
| Sprint 2 | 06/11 | 4,320 | 55 % | 3,960 | 80 | 4,350 | −360 | −390 | 0.92 | 0.91 |
| Sprint 3 | 20/11 | 5,280 | 63 % | 4,536 | 40 | 4,950 | −744 | −414 | 0.86 | 0.92 |
| Sprint 4 | 04/12 | 6,240 | 72 % | 5,184 | 56 | 5,790 | −1,056 | −606 | 0.83 | 0.90 |
| Corte | 13/12 | 6,720 | 78 % | 5,616 | 48 | 6,510 | −1,104 | −894 | 0.84 | 0.86 |

Fórmulas (Acta §18, Tabla 19): EV = avance × BAC · AC = horas × USD 15 · SV = EV − PV · CV = EV − AC · SPI = EV ÷ PV · CPI = EV ÷ AC. **EAC** = BAC ÷ CPI = 7,200 ÷ 0.86 ≈ **USD 8,346**, por encima del total con contingencia (USD 7,920).

**Interpretación.** El SPI está bajo la meta de 0.90 desde el Sprint 3 (dos sprints seguidos), lo que según el Acta §16 se registra como riesgo materializado y exige un plan de acción: concentrar el Sprint 5 en validación, despliegue y cierre, y dejar fuera de alcance cualquier mejora no crítica (por ejemplo, H-02 y H-04). El CPI cae porque el Sprint 2 consumió horas en desarrollo adelantado y el Sprint 5 en retrabajo de verificación.

## 6. Criterios de liberación

| Criterio ([PLAN_QA.md](../PLAN_QA.md) §3.3) | Valor | ¿Cumple? |
| --- | --- | --- |
| 100 % de requisitos críticos con pruebas | 12/12 | ✅ |
| ≥ 90 % de casos ejecutados aprobados | 158/158 automatizados; ⏳ manuales y de aceptación | ✅ parcial |
| Cero defectos críticos abiertos | 0 | ✅ |
| Sin vulnerabilidades altas o críticas | `npm audit` 0; ⏳ ZAP | ⏳ |
| ≥ 80 % de tareas de usuario sin ayuda | ⏳ | ⏳ |
