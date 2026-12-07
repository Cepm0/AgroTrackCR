# Plan de QA y de verificación y validación · AgroTrack CR

**Estado:** borrador para aprobación del equipo (WBS 1.3, OE-2). Desarrolla la sección 4 del primer entregable con lo que ya está implementado. Las metas de los objetivos OE-2 a OE-6 se toman del entregable sin cambios.

## 1. Modelo de calidad (ISO/IEC 25010)

| Característica | Subcaracterística | Cómo se evalúa en AgroTrack CR | Métrica | Meta |
| --- | --- | --- | --- | --- |
| Adecuación funcional | Completitud | Cada historia tiene casos que verifican su criterio de aceptación | % de historias con ≥1 caso en la matriz | 100 % |
| | Corrección | Las pruebas de integración comparan respuestas con el resultado esperado | % de casos aprobados | ≥ 90 % |
| Seguridad | Confidencialidad | Un productor no accede a datos de otro (HU-12) | Casos IT-SEG aprobados | 100 % |
| | Autenticidad | Contraseñas con scrypt y sal; sesiones con vencimiento | Casos IT-AUTH aprobados | 100 % |
| | Integridad | Validación de entradas en el servidor; CSRF por cabecera Origin | Defectos críticos/altos abiertos | 0 |
| Usabilidad | Facilidad de aprendizaje y operabilidad | Sesiones con productores usando el guion de tareas clave | % de participantes que completan sin ayuda | ≥ 80 % (≥ 3 productores) |
| | Accesibilidad | Campos con etiqueta y botones con nombre accesible (Playwright los localiza así); vista de 390 px | Pruebas de navegador aprobadas | 100 % |
| Mantenibilidad | Capacidad de prueba | La app se crea con base en memoria (`createApp()`), lo que permite pruebas aisladas | Cobertura de ramas del servidor | ≥ 80 % (actual: 99 %) |
| | Modificabilidad | Revisión de cada cambio por un par | % de cambios revisados | 100 % |

## 2. Requisitos no funcionales

Los identificadores NF-xx son provisionales. Hay que conciliarlos con los RNF del acta constitutiva (el README ya cita un RNF-02 de seguridad) antes de aprobar el plan.

| ID provisional | Requisito | Verificación |
| --- | --- | --- |
| NF-01 | La interfaz se usa en un teléfono de 390 px de ancho sin desplazamiento horizontal. | Playwright (vista móvil) + sesiones de usabilidad |
| NF-02 | Las contraseñas se guardan derivadas (scrypt con sal aleatoria), nunca en texto plano. | IT-AUTH-02 |
| NF-03 | Las sesiones vencen a las 24 h y se invalidan al cerrar sesión. | IT-AUTH-07, IT-AUTH-08 |
| NF-04 | Un productor solo puede consultar o modificar sus propios registros; los ajenos responden 404. | IT-SEG-01 a 03, `security.spec.js` |
| NF-05 | Todas las reglas de negocio (cantidades positivas, fechas no futuras, finca obligatoria) se validan en el servidor. | IT-EVT-*, IT-LOTE-*, UT-* |
| NF-06 | En producción la app se sirve por HTTPS con cookies `Secure`. | **Pendiente**: requiere despliegue |
| NF-07 | Tras 20 intentos fallidos de inicio de sesión se bloquea el acceso 15 minutos. | IT-AUTH-09 |
| NF-08 | La interfaz, los mensajes de error y los reportes están en español. | Revisión manual |

## 3. Estrategia de pruebas

### 3.1 Mapa por nivel

| Nivel | Herramienta | Qué verifica | Casos actuales |
| --- | --- | --- | --- |
| Unitarias | Vitest | Reglas puras de validación (cantidades, fechas, zona horaria) | 39 |
| Integración | Vitest + Supertest | API completa con base en memoria: reglas de negocio, sesión, persistencia | 109 (incluye seguridad) |
| Sistema | Playwright | Flujos completos en Chromium: registro → lote → cosecha → reporte → descarga | 5 |
| Seguridad | Supertest + Playwright + `npm audit` | Aislamiento entre productores, sesión, CSRF, entradas mal formadas, dependencias | IT-SEG-*, `security.spec.js` |
| Aceptación | Manual con productores | Tareas clave sin ayuda | Guion en [PRUEBAS.md](PRUEBAS.md) §6 (pendiente de ejecutar) |

Detalle de ejecución y matriz de trazabilidad: [PRUEBAS.md](PRUEBAS.md).

### 3.2 Técnicas de diseño de casos

| Técnica (ISTQB) | Tipo | Dónde se aplica |
| --- | --- | --- |
| Partición de equivalencia | Caja negra | Cantidades válidas/ inválidas (UT-01), estados y tipos permitidos (IT-LOTE-04, IT-EVT-06) |
| Análisis de valores límite | Caja negra | 0 / 0,001 / 100 000 000 / 100 000 000,01 (UT-01); día de inicio del lote y "hoy" (IT-EVT-05, IT-LOTE-05); 20 intentos de inicio de sesión (IT-AUTH-09) |
| Tabla de decisión | Caja negra | Campos requeridos según el tipo de evento: cosecha (cantidad + unidad), insumo (+ nombre del insumo), actividad (sin cantidad) (IT-EVT-01, 08, 10) |
| Transición de estados | Caja negra | Sesión: sin sesión → registrada → cerrada / vencida (IT-AUTH-06 a 08) |
| Pruebas basadas en casos de uso | Caja negra | Flujos de Playwright |
| Cobertura de sentencias y ramas | Caja blanca | `npm run test:coverage` sobre `server/` |
| Pruebas negativas y de abuso | Seguridad | Acceso con otra cuenta, Origin ajeno, JSON roto, cuerpo grande, texto con SQL (IT-SEG-*, IT-LOTE-09) |

### 3.3 Criterios de entrada, salida y liberación

**Entrada a pruebas de un cambio**
- El cambio compila (`npm run build`) y tiene casos nuevos o actualizados en la matriz si cambia una historia.
- El cambio está en una rama con pull request.

**Salida de un ciclo de pruebas**
- `npm run test:all` aprobado.
- Defectos encontrados registrados con la plantilla de defectos.
- Matriz de [PRUEBAS.md](PRUEBAS.md) actualizada.

**Liberación del MVP** (sección 4.4 del entregable)
- 100 % de los requisitos críticos con cobertura de pruebas.
- ≥ 90 % de los casos ejecutados aprobados.
- Cero defectos críticos abiertos.
- Cero vulnerabilidades críticas o altas conocidas sin resolver.
- Usabilidad: ≥ 80 % de al menos 3 productores completan las tareas clave sin ayuda.

### 3.4 Clasificación de severidad de defectos

| Severidad | Definición | Ejemplo |
| --- | --- | --- |
| Crítica | Pérdida o exposición de datos, o una función principal inutilizable | Un productor ve los lotes de otro |
| Alta | Una historia no cumple su criterio de aceptación y no hay alternativa | No se puede descargar el reporte |
| Media | Comportamiento incorrecto con alternativa o efecto limitado | DEF-01: error 500 en vez de 413 |
| Baja | Problema cosmético, de texto o de herramientas de prueba | DEF-02 |

## 4. Verificación estática

- **Revisión de código por pares:** cada pull request se revisa con la lista de chequeo de [PLANTILLAS.md](PLANTILLAS.md) antes de integrarse (OE-4: 100 % de los cambios).
- **Inspección del diseño:** [ARQUITECTURA.md](ARQUITECTURA.md) se inspecciona con la lista de chequeo de diseño y se firma un acta (OE-3: sin hallazgos críticos).
- **Código generado con IA:** el entregable establece que el código generado no se considera correcto automáticamente. Se aplica la misma revisión y las mismas pruebas que a cualquier otro cambio.

## 5. Ambiente de pruebas

| Ambiente | Uso | Estado |
| --- | --- | --- |
| Local, base en memoria | Vitest + Supertest | Disponible |
| Local, `data/e2e.sqlite` en puerto 3100 | Playwright | Disponible (lo arranca Playwright) |
| Instancia desplegada con HTTPS | Escaneo dinámico de seguridad, sesiones con productores | **Pendiente** |
