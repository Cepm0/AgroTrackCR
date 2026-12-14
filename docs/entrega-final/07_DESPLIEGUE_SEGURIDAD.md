# Actividad 7 · Despliegue y seguridad

**Prioridad:** media-alta · **WBS:** 1.5.6.3, 1.6.3.1, 1.6.3.2, 1.8.1.1 · **RNF-02** (seguridad)

El pipeline de CI genera el paquete `agrotrack-cr`, pero no despliega. Esta actividad publica el MVP con HTTPS, lo verifica y ejecuta un análisis dinámico con OWASP ZAP.

## 1. Preparación ya realizada (12/12/2026)

| Elemento | Detalle |
| --- | --- |
| **DEF-03 corregido** | Sin `TRUST_PROXY`, cualquier alojamiento con proxy HTTPS rechazaba el registro y el inicio de sesión con 403 "Origen no permitido". Ahora se configura `TRUST_PROXY=1`. Pruebas IT-DEP-01 a 03. |
| `render.yaml` | Blueprint de Render: Node 24, `npm ci --include=dev && npm run build`, `npm start`, `NODE_ENV=production`, `SECURE_COOKIES=true`, `TRUST_PROXY=1`. |
| `.github/workflows/zap.yml` | Flujo manual de Actions que ejecuta ZAP baseline contra la URL indicada y guarda el informe como artefacto `informe-zap`. |

## 2. Elegir el alojamiento

GitHub Pages no sirve: solo publica archivos estáticos y AgroTrack CR necesita el servidor Express.

| Opción | HTTPS | Persistencia de SQLite | Costo | Cuándo elegirla |
| --- | --- | --- | --- | --- |
| **Render, plan gratuito** (recomendada para el curso) | Incluido en `*.onrender.com` | **No**: la base se pierde al redesplegar, reiniciar o cuando el servicio se suspende por inactividad | Gratis | Demostración, pruebas cruzadas y ZAP. Documentar la limitación |
| Render con disco persistente | Incluido | Sí, montando el disco en `/opt/render/project/src/data` | De pago | Si el profesor exige que los datos sobrevivan reinicios |
| Otro proveedor con volumen (Railway, Fly.io) | Incluido | Sí, con volumen | Según el proveedor | Si el equipo ya tiene cuenta |

Con el plan gratuito, el primer acceso tras un rato sin uso tarda unos segundos mientras el servicio despierta. Para las sesiones con productores, abrir la URL unos minutos antes.

## 3. Desplegar en Render

1. Combinar el PR #1 y esta rama en `main` (actividad 3).
2. Entrar a render.com con la cuenta de GitHub del propietario del repositorio → **New → Blueprint** → elegir `Cepm0/AgroTrackCR`. Render lee `render.yaml`.
3. Confirmar y esperar el primer despliegue. Copiar la URL `https://agrotrack-cr-xxxx.onrender.com`.
4. Si se usa otro proveedor, configurar las mismas cuatro variables de entorno y los mismos comandos.

**Captura C-05:** la aplicación abierta con el candado visible y la URL completa.

## 4. Verificación del despliegue

Anotar resultado y captura de cada paso en `docs/evidencias/despliegue/`.

| # | Verificación | Cómo | Esperado | Resultado |
| --- | --- | --- | --- | --- |
| D-1 | HTTPS activo | Abrir la URL | Candado, certificado válido | ⏳ |
| D-2 | HTTP redirige a HTTPS | `curl -I http://<host>/` | 301/308 hacia `https://` | ⏳ |
| D-3 | Registro e inicio de sesión funcionan (DEF-03) | Crear una cuenta | Entra al panel, sin 403 | ⏳ |
| D-4 | Cookie segura | DevTools → Application → Cookies → `agro_session` | `HttpOnly`, `Secure`, `SameSite=Lax` | ⏳ |
| D-5 | Base no descargable | `curl -I https://<host>/data/agrotrack.sqlite` | 404 | ⏳ |
| D-6 | Pruebas de sistema contra la URL | `PLAYWRIGHT_BASE_URL=https://<host> npm run test:e2e` | 5/5 | ⏳ |
| D-7 | Guion de aceptación | [PRUEBAS.md](../PRUEBAS.md) §6, pasos 1–8 | Todo correcto | ⏳ |
| D-8 | Cabeceras de seguridad | `curl -sI https://<host>/` | Ver §5 | ⏳ |

## 5. Análisis dinámico con OWASP ZAP

### 5.1 Ejecutar

**Opción A — GitHub Actions (sin instalar nada):** Actions → *Escaneo dinámico OWASP ZAP* → **Run workflow** → pegar la URL → descargar el artefacto `informe-zap`.

**Opción B — Docker local:**

```sh
mkdir -p docs/evidencias/seguridad
docker run --rm -v "$PWD/docs/evidencias/seguridad:/zap/wrk:rw" -t ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t https://<host> -r zap-antes.html -J zap-antes.json -I
```

El *baseline* rastrea la aplicación y analiza las respuestas de forma pasiva; no ataca. Solo escanear la URL propia.

### 5.2 Hallazgos esperados

La revisión estática (H-03) anticipa estas alertas, porque el servidor solo envía `X-Content-Type-Options` y `Referrer-Policy`:

| Alerta probable de ZAP | Riesgo | Corrección propuesta |
| --- | --- | --- |
| Content Security Policy (CSP) Header Not Set | Medio | Cabecera `Content-Security-Policy` con `default-src 'self'` y lo que requiera la interfaz |
| Missing Anti-clickjacking Header | Medio | `frame-ancestors 'none'` en la CSP y `X-Frame-Options: DENY` |
| Strict-Transport-Security Header Not Set | Bajo | `Strict-Transport-Security: max-age=31536000` solo cuando `SECURE_COOKIES=true` |
| Permissions Policy Header Not Set | Bajo | `Permissions-Policy` restrictiva |

### 5.3 Ciclo de corrección

1. Guardar el primer informe como `zap-antes.*`.
2. Registrar cada alerta Media o Alta como defecto (DEF-xx) en [PRUEBAS.md](../PRUEBAS.md) §8.
3. Corregir en una rama `fix/DEF-xx-cabeceras`, con una prueba de integración que verifique las cabeceras, y combinar mediante PR revisado.
4. Redesplegar, volver a ejecutar ZAP y guardar `zap-despues.*`.
5. Las alertas que se acepten sin corregir se documentan con su justificación.

### 5.4 Resultados

**Ejecución local preliminar (13/12/2026).** Como todavía no hay despliegue, se escaneó la aplicación local en modo producción (`NODE_ENV=production`, `http://127.0.0.1:3200`, sin HTTPS). Docker no arrancaba en el equipo, así que se usó ZAP 2.17.1 multiplataforma en modo daemon, con el mismo procedimiento del *baseline*: rastreo de 1 minuto y análisis pasivo, sin ataques. Informes: `docs/evidencias/seguridad/2026-12-13_seguridad_zap-local-antes.*` y `2026-12-13_seguridad_zap-local-despues.*`.

| Alerta | Riesgo | Instancias (antes) | Acción | Instancias (después) | Estado |
| --- | --- | --- | --- | --- | --- |
| Content Security Policy (CSP) Header Not Set (10038) | Medio | 1 | DEF-04: cabecera `Content-Security-Policy` | 0 | Corregido (rama `fix/DEF-04-cabeceras`) |
| Missing Anti-clickjacking Header (10020) | Medio | 1 | DEF-05: `X-Frame-Options: DENY` y `frame-ancestors 'none'` | 0 | Corregido (rama `fix/DEF-04-cabeceras`) |
| CSP: Failure to Define Directive with No Fallback (10055) | Medio | 2 | DEF-06: 404 propio que conserva la CSP | 0 | Corregido (rama `fix/DEF-04-cabeceras`) |
| Modern Web Application (10109) | Informativo | 1 | Ninguna: solo indica que la interfaz es una SPA | 1 | Aceptada |

Además se agregaron `Permissions-Policy` y `Strict-Transport-Security` (esta última solo con `SECURE_COOKIES=true`). El escaneo local no puede evaluar HTTPS, HSTS ni la cookie `Secure`.

**Ejecución sobre el despliegue ⏳:** pendiente de la URL pública (`zap-antes.*` y `zap-despues.*`).

## 6. Informe de seguridad (WBS 1.6.3.2)

Resumen para el informe final, completar al terminar:

| Control | Evidencia | Resultado |
| --- | --- | --- |
| Contraseñas con scrypt y sal aleatoria | Revisión de código; IT-AUTH-* | ✅ |
| Sesión HttpOnly, SameSite=Lax, Secure en producción, 24 h | D-4; IT-AUTH-* | ⏳ D-4 |
| Bloqueo tras 20 intentos fallidos | IT-AUTH-* | ✅ |
| Aislamiento por productor (HU-12) | IT-SEG-01..03; captura `12-HU12-lote-ajeno-404.png` | ✅ |
| Protección CSRF por origen | IT-SEG-*; IT-DEP-03 | ✅ |
| Límite de tamaño de solicitud (DEF-01) | IT-SEG-08 | ✅ |
| Base de datos no descargable | Playwright; D-5 | ✅ local · ⏳ D-5 |
| Dependencias sin vulnerabilidades conocidas | `npm audit` | ✅ 0 |
| HTTPS en el despliegue | D-1, D-2 | ⏳ |
| Escaneo dinámico sin alertas altas | ZAP | ⏳ |

No se afirma certificación de seguridad; es la verificación del MVP académico.
