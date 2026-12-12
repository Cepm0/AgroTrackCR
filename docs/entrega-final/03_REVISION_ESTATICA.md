# Actividad 3 · Verificación estática y revisión por pares

**Prioridad:** alta · **WBS:** 1.3.4, 1.4.4, 1.5.6.4 · **Referencia:** [PLAN_QA.md](../PLAN_QA.md) §4, listas de [PLANTILLAS.md](../PLANTILLAS.md) §4 y §5

## 1. Cómo se hizo

La revisión se preparó el 12/12/2026 sobre la rama `feature/ci-cd` (PR #1) leyendo los requisitos, `ARQUITECTURA.md`, `openapi.yaml` y el código de `server/` y `src/`, y comprobando los hallazgos dudosos con peticiones reales al servidor. Cada punto indica la evidencia en la que se apoya.

**Pendiente del equipo:** un integrante que **no** sea autor del código confirma cada punto, cambia lo que no comparta y firma la sección 7. La revisión por pares es válida solo con esa firma.

Leyenda: ✅ cumple · ⚠️ cumple con observación · ❌ no cumple (genera hallazgo)

## 2. Revisión de requisitos

| # | Criterio | Resultado | Evidencia |
| --- | --- | --- | --- |
| RQ-1 | Las 12 historias tienen criterios de aceptación verificables (Dado/Cuando/Entonces) | ✅ | Primer entregable; matriz de [PRUEBAS.md](../PRUEBAS.md) §5 |
| RQ-2 | Cada historia tiene al menos un caso de prueba | ✅ | Matriz §5: 12 de 12 |
| RQ-3 | Los requisitos no funcionales son medibles | ✅ | [PLAN_QA.md](../PLAN_QA.md) §2 |
| RQ-4 | No hay historias contradictorias | ✅ | Revisión de la matriz |
| RQ-5 | El alcance coincide con lo implementado | ⚠️ | HU-10 pedía un reporte descargable y se entrega `.txt`, no PDF; el módulo de animales está fuera de las 12 historias. Ambos se formalizan en [04_CONTROL_CAMBIOS.md](04_CONTROL_CAMBIOS.md) (CC-02, CC-04) |
| RQ-6 | Los roles del WBS 1.4.1.3 están cubiertos | ⚠️ | Solo existe el rol productor; ver CC-05 |
| RQ-7 | Hay perfil de usuario validado | ❌ | Depende de la actividad 1 (H-01) |

## 3. Revisión de arquitectura (lista §5 de PLANTILLAS)

| # | Criterio | Resultado | Evidencia |
| --- | --- | --- | --- |
| AR-1 | Cada historia HU-01 a HU-12 se rastrea a un módulo y una ruta | ✅ | [ARQUITECTURA.md](../ARQUITECTURA.md) §2 y [openapi.yaml](../openapi.yaml) |
| AR-2 | Separación en tres capas (React, Express, SQLite) | ✅ | ARQUITECTURA.md §1 |
| AR-3 | Las amenazas de la sección 5 tienen control y prueba | ✅ | IT-SEG-*, `security.spec.js` |
| AR-4 | Las diferencias con la propuesta están justificadas y registradas | ⚠️ | Justificada en el README; se registra formalmente en CC-01 |
| AR-5 | El diseño permite desplegar con HTTPS | ❌→✅ | **DEF-03**: detrás de un proxy HTTPS el control de origen rechazaba los POST con 403. Corregido con `TRUST_PROXY` (commit `a59e85f`), pruebas IT-DEP-01 a 03 |
| AR-6 | El diseño contempla cabeceras de seguridad del navegador | ⚠️ | Hay `X-Content-Type-Options` y `Referrer-Policy`; faltan `Content-Security-Policy`, protección contra *clickjacking* y HSTS (H-03). Se confirmará con ZAP en la actividad 7 |

## 4. Revisión del modelo de datos

| # | Criterio | Resultado | Evidencia |
| --- | --- | --- | --- |
| MD-1 | El modelo permite reconstruir la historia completa de un lote | ✅ | `events.lot_id`; `GET /api/lots/:id/report` |
| MD-2 | Cada entidad tiene propietario y las consultas lo usan | ✅ | `user_id` en `lots`, `events` y animales; `ownLot()` filtra por `id` y `user_id` |
| MD-3 | Reglas de fechas y cantidades definidas en el diccionario | ✅ | ARQUITECTURA.md §4.2; `server/validation.js` |
| MD-4 | Identificadores generados por el servidor | ✅ | `randomUUID()` / prefijo `AT-` |
| MD-5 | Campos con estructura flexible | ⚠️ | `lots.data`, `events.data` y `users.profile` guardan JSON en texto: simplifica el MVP, pero la base no puede validar tipos ni hacer consultas por campo. Aceptable para el MVP; anotar como deuda técnica |
| MD-6 | Limpieza de datos temporales | ⚠️ | Las sesiones vencidas no se eliminan de la tabla `sessions` (solo se ignoran); el mapa de intentos fallidos vive en memoria. Impacto bajo en el MVP (H-04) |

## 5. Revisión de código (lista §4 de PLANTILLAS)

Aplicada al PR #1 y al estado actual de `server/` y `src/`.

| # | Criterio | Resultado | Evidencia |
| --- | --- | --- | --- |
| CR-1 | El cambio corresponde a una historia o defecto | ✅ | PR #1: CI/CD (WBS 1.1.3.1) y corrección del 404 de la base |
| CR-2 | `npm test` y `npm run build` pasan; `test:e2e` también | ✅ | 153/153 Vitest, 5/5 Playwright, build aprobado (12/12/2026, Linux, Node 22) y Actions en verde |
| CR-3 | Hay pruebas nuevas o actualizadas y la matriz está al día | ✅ | `tests/integration/deploy.test.js` y PRUEBAS.md §8 |
| CR-4 | Las reglas de negocio se validan en el servidor | ✅ | Cantidades, unidades y fechas en `server/app.js` y `validation.js` |
| CR-5 | Toda consulta filtra por `user_id`; lo ajeno responde 404 | ✅ | Todas las consultas de lotes, eventos y animales; captura `12-HU12-lote-ajeno-404.png` |
| CR-6 | SQL con parámetros `?`, nunca concatenado | ✅ | Todas las llamadas usan `db.prepare(...).run/get/all(?)` |
| CR-7 | Valores permitidos iguales en servidor y formulario | ✅ | Unidades `kg, g, L, mL, unidades` en `server/app.js` y `src/main.jsx` |
| CR-8 | Datos antiguos sin el campo nuevo se leen sin error | ✅ | Tablas `CREATE TABLE IF NOT EXISTS`; animales no altera tablas previas |
| CR-9 | Textos al usuario en español | ✅ | Mensajes de error y UI |
| CR-10 | No se suben secretos, bases ni `.env` | ✅ | `.gitignore` excluye `data/`; `fs.deny` en Vite |
| CR-11 | Respuestas de error coherentes | ❌→✅ | **OBS-02**: con sesión, `GET /api/ruta-inexistente` devolvía 200 con HTML. Corregido (commit `a59e85f`), IT-DEP-04/05 |
| CR-12 | Legibilidad y mantenibilidad | ⚠️ | Cada ruta está escrita en una sola línea muy larga (`server/app.js` tiene líneas de más de 1 000 caracteres). Dificulta revisar diferencias y hace inútil la cobertura por líneas (H-02) |
| CR-13 | Código generado con IA leído y explicable por el autor | ⏳ | Debe confirmarlo cada autor |

## 6. Hallazgos

| ID | Origen | Descripción | Severidad | Acción | Estado |
| --- | --- | --- | --- | --- | --- |
| DEF-03 | AR-5 | Origen rechazado detrás de proxy HTTPS | Alta | `TRUST_PROXY` + IT-DEP-01..03 | Corregido y reprobado |
| OBS-02 | CR-11 | 200 HTML en rutas `/api` inexistentes | Baja | 404 JSON + IT-DEP-04/05 | Corregido y reprobado |
| H-01 | RQ-7 | Perfil de usuario sin validar | Media | Actividad 1 | Abierto |
| H-02 | CR-12 | Rutas en una sola línea | Baja | Formatear con Prettier en un PR aparte, sin cambios de lógica | Abierto (opcional) |
| H-03 | AR-6 | Faltan CSP, anti-clickjacking y HSTS | Media | Confirmar con ZAP y corregir en actividad 7 | Abierto |
| H-04 | MD-6 | Sesiones vencidas e intentos no se depuran | Baja | Backlog | Abierto |

## 7. Aprobación del PR #1 ⏳ pendiente

1. Un integrante distinto de quien abrió el PR entra a **Pull requests → #1 → Files changed**, revisa con esta lista y deja comentarios donde corresponda.
2. **Review changes → Approve** con el comentario: "Revisado con la lista de chequeo de revisión de código (03_REVISION_ESTATICA.md §5)".
3. Captura C-01 (aprobación) y C-02 (checks en verde).
4. Combinar con **Squash and merge** o **Create a merge commit**, según acuerde el equipo.
5. Opcional, si alguien tiene permisos de administrador: **Settings → Rules → Rulesets** para exigir "Verificaciones obligatorias" y una aprobación en `main` (C-03).

| Revisión | Revisor (no autor) | Fecha | Firma |
| --- | --- | --- | --- |
| Requisitos | | | |
| Arquitectura | | | |
| Modelo de datos | | | |
| Código / PR #1 | | | |
