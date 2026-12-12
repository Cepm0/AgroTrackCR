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

## 5. Valor ganado (EVM)

Requiere el presupuesto en horas o colones del cronograma de 15 semanas (WBS 1.1.1.2) y las horas reales del equipo. ⏳ Completar con datos reales.

| Sigla | Significado | Cómo obtenerlo | Valor |
| --- | --- | --- | --- |
| BAC | Presupuesto total | Suma del presupuesto del cronograma | |
| PV | Valor planificado a la fecha de corte | Presupuesto de las tareas que debían estar terminadas | |
| EV | Valor ganado | Presupuesto de las tareas realmente terminadas (por WBS: 100 % si ✅, 50 % si 🟡, 0 % si ❌) | |
| AC | Costo real | Horas reales registradas × costo por hora | |
| SV | Variación del cronograma | EV − PV | |
| CV | Variación del costo | EV − AC | |
| SPI | Índice de desempeño del cronograma | EV ÷ PV (≥ 1 = a tiempo) | |
| CPI | Índice de desempeño del costo | EV ÷ AC (≥ 1 = bajo presupuesto) | |
| EAC | Estimación al terminar | BAC ÷ CPI | |

## 6. Criterios de liberación

| Criterio ([PLAN_QA.md](../PLAN_QA.md) §3.3) | Valor | ¿Cumple? |
| --- | --- | --- |
| 100 % de requisitos críticos con pruebas | 12/12 | ✅ |
| ≥ 90 % de casos ejecutados aprobados | 158/158 automatizados; ⏳ manuales y de aceptación | ✅ parcial |
| Cero defectos críticos abiertos | 0 | ✅ |
| Sin vulnerabilidades altas o críticas | `npm audit` 0; ⏳ ZAP | ⏳ |
| ≥ 80 % de tareas de usuario sin ayuda | ⏳ | ⏳ |
