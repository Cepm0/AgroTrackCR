# Análisis de brechas frente al Primer Entregable

Comparación entre lo comprometido en el *Primer Entregable – Propuesta Inicial y Definición del Proyecto* (12 de octubre de 2026) y lo que existe en este repositorio al 6 de diciembre de 2026.

**Leyenda:** ✅ cumplido en el repositorio · 🟡 parcial · ❌ pendiente · 👥 actividad del equipo que no se puede resolver con código.

## 1. Funcionalidades del MVP (alcance de 5 funcionalidades + autenticación)

| Funcionalidad / historia | Estado | Evidencia |
| --- | --- | --- |
| Perfil del productor y finca (HU-01, HU-02) | ✅ | `PUT /api/profile`; pruebas IT-PERF-* |
| Lotes con identificador único (HU-03, HU-04) | ✅ | `POST/PUT /api/lots`; IT-LOTE-* |
| Eventos: cosecha, insumo, actividad (HU-05 a HU-07) | ✅ | `POST /api/lots/:id/events`; IT-EVT-* |
| Historial cronológico y filtros (HU-08) | ✅ | Vista de actividades; IT-HIST-01 |
| Reporte de trazabilidad (HU-09) | ✅ | `GET /api/lots/:id/report`; IT-REP-* |
| Descarga del reporte (HU-10) | ✅ | Archivo `.txt` legible; prueba de navegador. No es PDF ni certificación oficial. |
| Inicio de sesión seguro (HU-11) | ✅ | scrypt + sal, cookie HttpOnly, bloqueo tras 20 intentos; IT-AUTH-* |
| Acceso solo a registros propios (HU-12) | ✅ | Filtro por `user_id` en cada consulta; IT-SEG-*, `security.spec.js` |
| Roles (WBS 1.4.1.3 "autenticación y roles") | 🟡 | Solo existe el rol *productor*. No hay rol de administrador de la APIV. El entregable no define historias para otros roles, así que no se considera un incumplimiento del MVP. |
| Animales de la finca | ➕ | Fuera del alcance original; añadido a pedido. |

## 2. Tecnologías propuestas (Tabla 3)

| Componente | Propuesto | Implementado | Estado |
| --- | --- | --- | --- |
| Frontend | React | React 19 + Vite | ✅ |
| Backend | Node.js con Express | Node.js + Express 5 | ✅ |
| Base de datos | PostgreSQL | SQLite (`node:sqlite`) | 🟡 Cambio justificado en el README (ejecutar sin instalar un servidor). Debe registrarse en el control de cambios (WBS 1.1.3.2). |
| Control de versiones | Git y GitHub | Git; remoto GitHub | ✅ |
| Pruebas unitarias | Vitest | Vitest 5 | ✅ (añadido en esta revisión) |
| Pruebas de integración | Supertest | Supertest 7 con Vitest | ✅ (añadido en esta revisión) |
| Pruebas funcionales | Playwright | Playwright | ✅ |
| Documentación de API | OpenAPI | [openapi.yaml](openapi.yaml) | ✅ (añadido en esta revisión) |

## 3. Estructura de desglose del trabajo (WBS)

### 1.1 Gestión del proyecto
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.1.1.1 Propuesta inicial | ✅ | Primer entregable |
| 1.1.1.2 Cronograma de 15 semanas | 👥 ❌ | No está en el repositorio |
| 1.1.1.3 Matriz de roles | 👥 ❌ | |
| 1.1.1.4 Registro de riesgos | 👥 ❌ | |
| 1.1.2 Informes de avance y minutas | 👥 ❌ | |
| 1.1.3.1 Repositorio con estrategia de ramas | 🟡 | Hay repositorio, pero todo se ha confirmado en `main`; el entregable promete ramas por funcionalidad y revisión antes de integrar. |
| 1.1.3.2 Registro de control de cambios | 🟡 | CC-01 a CC-05 redactados en [entrega-final/04_CONTROL_CAMBIOS.md](entrega-final/04_CONTROL_CAMBIOS.md); falta la aprobación |

### 1.2 Especificación de requisitos (OE-1)
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.2.1.1 Guía de entrevista | 🟡 | Plantilla en [PLANTILLAS.md](PLANTILLAS.md) |
| 1.2.1.2 Resúmenes de ≥3 entrevistas | 👥 ❌ | Requiere entrevistas reales |
| 1.2.1.3 Perfil de usuario | 🟡 | Hay una descripción en [MANUAL_USUARIO.md](MANUAL_USUARIO.md); falta validarla con entrevistas |
| 1.2.2 Backlog con criterios Dado/Cuando/Entonces | ✅ | 12 historias del entregable; matriz en [PRUEBAS.md](PRUEBAS.md) |
| 1.2.2 Backlog en GitHub Projects (Issues + Kanban) | 👥 ❌ | No hay evidencia en el repositorio |
| 1.2.3 Requisitos no funcionales y glosario | 🟡 | Definidos en [PLAN_QA.md](PLAN_QA.md) (sección 2) y glosario en [ARQUITECTURA.md](ARQUITECTURA.md); falta la aprobación del equipo |

### 1.3 Plan de QA y V&V (OE-2)
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.3.1 Modelo de calidad y métricas | 🟡 | Borrador en [PLAN_QA.md](PLAN_QA.md), basado en ISO/IEC 25010 |
| 1.3.2 Mapa de pruebas por nivel, técnicas y criterios | 🟡 | Borrador en PLAN_QA.md; requiere aprobación del equipo |
| 1.3.3 Catálogo de casos y matriz de trazabilidad | ✅ | [PRUEBAS.md](PRUEBAS.md), sección 5; 12 de 12 historias con casos |
| 1.3.4 Listas de chequeo de revisión de código e inspección de diseño | 🟡 | Aplicadas en [entrega-final/03_REVISION_ESTATICA.md](entrega-final/03_REVISION_ESTATICA.md); falta la firma del revisor |

### 1.4 Diseño de la solución (OE-3)
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.4.1 Diagrama de arquitectura y stack | ✅ | [ARQUITECTURA.md](ARQUITECTURA.md) |
| 1.4.1.3 Diseño de seguridad | ✅ | ARQUITECTURA.md, sección 5 |
| 1.4.2 Diagrama entidad-relación y diccionario de datos | ✅ | ARQUITECTURA.md, sección 4 (reconstruido del código) |
| 1.4.3 Wireframes y prototipo navegable | 🟡 | La aplicación funciona como prototipo navegable; no hay wireframes |
| 1.4.4 Inspección del diseño y acta de aprobación | 👥 ❌ | Plantilla de inspección en PLANTILLAS.md |

### 1.5 MVP (OE-4)
| Entregable | Estado | Nota |
| --- | --- | --- |
| Módulos de perfil, eventos, historial y reporte | ✅ | |
| Suites de pruebas unitarias por módulo | 🟡 | La lógica de validación compartida tiene pruebas unitarias; cada módulo tiene pruebas de integración. El cliente React no tiene pruebas unitarias propias (lo cubre Playwright). |
| 1.5.6.1 Autenticación y control de acceso | ✅ | |
| 1.5.6.2 Base de datos implementada | ✅ | SQLite |
| 1.5.6.3 Ambiente de pruebas desplegado | ❌ | Solo local. GitHub Pages no puede ejecutar el backend; hace falta un alojamiento con Node.js. |
| 1.5.6.4 Registro de revisiones de código por pares | 👥 ❌ | OE-4 exige 100 % de cambios revisados |

### 1.6 Verificación del sistema (OE-5)
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.6.1 Pruebas de integración e informe | ✅ | 109 casos Supertest; resultados en PRUEBAS.md §7 |
| 1.6.2 Pruebas de sistema e informe | ✅ | 5 pruebas Playwright; resultados en PRUEBAS.md §7 |
| 1.6.3.1 Escaneo de vulnerabilidades | 🟡 | `npm audit`: 0 vulnerabilidades en dependencias. Falta un escaneo dinámico (p. ej. OWASP ZAP) sobre una instancia desplegada. |
| 1.6.3.2 Informe de seguridad | 🟡 | Controles probados en IT-SEG-*; falta un informe formal y la verificación de HTTPS |
| 1.6.4 Registro de defectos | 🟡 | DEF-01, DEF-02 y OBS-01 en PRUEBAS.md §8; plantilla en PLANTILLAS.md |

### 1.7 Validación con usuarios (OE-6)
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.7.1.1 Guion de tareas clave | ✅ | PRUEBAS.md §6 |
| 1.7.1.2–3 Sesiones con ≥3 productores e informe | 👥 ❌ | Plantilla de registro en PLANTILLAS.md |
| 1.7.2 Casos y acta de aceptación | 👥 ❌ | Plantilla de acta en PLANTILLAS.md |

### 1.8 Cierre y entrega
| Entregable | Estado | Nota |
| --- | --- | --- |
| 1.8.1.1 Versión final desplegada | ❌ | Requiere alojamiento Node.js con HTTPS |
| 1.8.1.2 Código fuente en el repositorio | ✅ | |
| 1.8.2.1 Manual de usuario | ✅ | [MANUAL_USUARIO.md](MANUAL_USUARIO.md) |
| 1.8.2.2 Manual técnico y de instalación | ✅ | [README.md](../README.md) + [ARQUITECTURA.md](ARQUITECTURA.md) + [openapi.yaml](openapi.yaml) |
| 1.8.3 Informe final, lecciones aprendidas, presentación | 👥 ❌ | |

## 4. Criterios de liberación (sección 4.4 del entregable)

| Criterio | Estado actual |
| --- | --- |
| 100 % de requisitos críticos con cobertura de pruebas | ✅ Las 12 historias (todas las de prioridad alta) tienen casos automatizados |
| ≥ 90 % de casos ejecutados aprobados | ✅ 153 de 153 casos automatizados (100 %). Falta sumar los casos manuales y de aceptación cuando se ejecuten. |
| Cero defectos críticos abiertos | ✅ Ninguno conocido; DEF-01 (media) corregido |
| Sin vulnerabilidades críticas o altas conocidas | 🟡 `npm audit` limpio; falta el escaneo dinámico y verificar HTTPS en el despliegue |

## 5. Prioridades sugeridas

1. **Desplegar un ambiente de pruebas** con Node.js, HTTPS y `SECURE_COOKIES=true` (bloquea 1.5.6.3, 1.6.3 y 1.8.1.1).
2. **Sesiones con al menos 3 productores** usando el guion y la plantilla (OE-6), y entrevistas (OE-1).
3. **Registrar el cambio PostgreSQL → SQLite** y la ampliación de animales en el control de cambios.
4. **Trabajar con ramas y pull requests revisados** por un par para cumplir el 100 % de revisión del OE-4.
5. **Aprobar en equipo** el [PLAN_QA.md](PLAN_QA.md) y el diseño ([ARQUITECTURA.md](ARQUITECTURA.md)) con su acta.
