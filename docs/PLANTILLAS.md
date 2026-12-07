# Plantillas de QA y de proyecto · AgroTrack CR

Plantillas para las actividades del equipo que no se pueden automatizar (WBS 1.2.1, 1.3.4, 1.4.4, 1.6.4 y 1.7). Copie la sección que necesite y complétela con datos reales; no la complete con datos inventados.

## 1. Guía de entrevista con productores (OE-1, WBS 1.2.1.1)

**Datos:** fecha · entrevistador · productor (código, no nombre real si no hay consentimiento) · cultivo principal · tamaño de la finca · ¿pertenece a una cooperativa?

1. ¿Cómo registra hoy sus cosechas, insumos y labores? ¿Papel, celular, nada?
2. ¿Cuánto tarda en reconstruir lo que pasó en un lote durante la última temporada?
3. ¿Algún comprador le ha pedido pruebas de origen o de prácticas? ¿Qué le pidió exactamente?
4. ¿Qué datos de un lote considera indispensables?
5. ¿Qué dispositivo usaría para registrar (celular, computadora)? ¿Tiene señal en la finca?
6. ¿En qué formato le serviría el reporte (papel, PDF, mensaje de WhatsApp)?
7. ¿Qué le preocupa de guardar sus datos en línea?
8. (Mostrar la aplicación) ¿Qué entiende de esta pantalla? ¿Qué cambiaría?

**Resumen:** necesidades confirmadas · necesidades nuevas · historias afectadas (HU-xx) · cita textual relevante.

## 2. Registro de sesión de usabilidad (OE-6, WBS 1.7.1.2)

**Sesión:** fecha · moderador · observador · participante (código) · dispositivo y navegador · versión (commit)

| Tarea | Completó sin ayuda (Sí/No) | Ayuda solicitada | Errores | Tiempo (min) | Comentarios |
| --- | --- | --- | --- | --- | --- |
| T1 Crear cuenta y completar finca | | | | | |
| T2 Registrar un lote | | | | | |
| T3 Registrar una cosecha | | | | | |
| T4 Registrar un insumo | | | | | |
| T5 Generar y descargar el reporte | | | | | |

**Resultado:** tareas completadas sin ayuda / total = ___ %. Meta: ≥ 80 % con al menos 3 participantes.

## 3. Registro de defectos (WBS 1.6.4.1)

| Campo | Valor |
| --- | --- |
| ID | DEF-xx |
| Historia / caso | HU-xx / IT-xxx |
| Versión (commit) | |
| Navegador / dispositivo | |
| Precondiciones | |
| Pasos | 1. … 2. … |
| Resultado esperado | |
| Resultado observado | |
| Severidad | Crítica / Alta / Media / Baja (ver [PLAN_QA.md](PLAN_QA.md) §3.4) |
| Evidencia | Captura, salida de la prueba |
| Estado | Abierto / En corrección / Corregido / Verificado / Cerrado |
| Responsable | |

## 4. Lista de chequeo de revisión de código (WBS 1.3.4.1)

Para cada pull request; el revisor no es el autor.

- [ ] El cambio corresponde a una historia o defecto identificado.
- [ ] `npm test` y `npm run build` pasan; si cambia la interfaz, también `npm run test:e2e`.
- [ ] Hay pruebas nuevas o actualizadas, y la matriz de [PRUEBAS.md](PRUEBAS.md) está al día.
- [ ] Toda regla de negocio nueva se valida en el servidor, no solo en el formulario.
- [ ] Toda consulta nueva filtra por `user_id`; un registro ajeno responde 404.
- [ ] Las consultas SQL usan parámetros (`?`), nunca texto concatenado.
- [ ] Los valores permitidos (estados, tipos, unidades) coinciden en el servidor y en el formulario.
- [ ] Los datos antiguos sin el campo nuevo se siguen leyendo sin error.
- [ ] Los textos para el usuario están en español.
- [ ] No se suben secretos, bases de datos (`data/`) ni archivos `.env`.
- [ ] Si el código se generó con IA, el autor lo leyó completo y puede explicarlo.

## 5. Lista de chequeo de inspección del diseño (WBS 1.3.4.2, 1.4.4)

- [ ] Cada historia HU-01 a HU-12 se puede rastrear a un módulo y a una ruta de [ARQUITECTURA.md](ARQUITECTURA.md).
- [ ] El modelo de datos permite reconstruir la historia completa de un lote.
- [ ] Cada entidad tiene propietario y las consultas lo usan.
- [ ] Las reglas de fechas y cantidades están definidas en el diccionario de datos.
- [ ] Las amenazas de la sección 5 de ARQUITECTURA.md tienen un control y una prueba.
- [ ] Las diferencias con la propuesta (SQLite en lugar de PostgreSQL) están justificadas y registradas.
- [ ] El diseño permite desplegar con HTTPS.

**Hallazgos:** ID · descripción · severidad · responsable · estado.

## 6. Acta de aceptación (WBS 1.7.2.2, 1.4.4.2)

| Campo | Valor |
| --- | --- |
| Proyecto | AgroTrack CR |
| Objeto | Diseño / MVP versión ___ (commit ___) |
| Fecha | |
| Participantes | Product Owner, equipo, representantes de productores |
| Historias aceptadas | |
| Historias rechazadas y motivo | |
| Defectos abiertos y severidad | |
| Cumplimiento de criterios de liberación | Cobertura ___ % · casos aprobados ___ % · defectos críticos abiertos ___ · vulnerabilidades altas ___ |
| Decisión | Aceptado / Aceptado con observaciones / Rechazado |
| Firmas | |

## 7. Registro de control de cambios (WBS 1.1.3.2)

| ID | Fecha | Cambio | Motivo | Impacto | Aprobado por |
| --- | --- | --- | --- | --- | --- |
| CC-01 | | Base de datos SQLite en lugar de PostgreSQL | Ejecutar y probar el MVP sin instalar un servidor | Persistencia; despliegue | |
| CC-02 | | Ampliación: registro de animales | Solicitud posterior del equipo | Nuevo módulo fuera de las 12 historias | |
| CC-03 | | Pruebas migradas de `node:test` a Vitest + Supertest | Alinear con las herramientas del primer entregable | Solo pruebas | |
