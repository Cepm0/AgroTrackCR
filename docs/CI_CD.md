# Integración continua y entrega de AgroTrack CR

El flujo automatiza verificaciones repetibles para el curso de Pruebas y Aseguramiento de la Calidad del Software de ULACIT. Cada ejecución vincula el cambio evaluado con resultados de pruebas, cobertura, auditoría y compilación. Una ejecución aprobada genera un paquete listo para instalar con Node.js 24.

## Activación

El flujo se ejecuta en cada `push`, en los pull requests dirigidos a `main` y mediante `workflow_dispatch` desde **Actions** cuando el flujo esté disponible en la rama por defecto. Un cambio en una rama con PR abierto puede generar una ejecución para el commit de la rama y otra para el resultado de combinarlo con la base.

## Etapas y herramientas

| Etapa | Herramienta y resultado |
| --- | --- |
| Preparación | GitHub Actions usa Ubuntu, Node.js 24 y la caché de npm. `npm ci` instala a partir del archivo de bloqueo. |
| Pruebas unitarias | Vitest ejecuta `tests/unit/` y genera un informe JUnit. |
| Pruebas de integración | Vitest y Supertest ejecutan `tests/integration/` contra Express con SQLite en memoria y generan un informe JUnit. |
| Cobertura | Vitest y V8 vuelven a ejecutar ambas suites en una sola medición del servidor. Se excluye el punto de entrada `server/index.js`. Se guarda un informe HTML. |
| Pruebas funcionales y de sistema | Playwright instala Chromium, inicia la aplicación con SQLite de pruebas y ejecuta `tests/browser/` en modo headless. Guarda JUnit, HTML, capturas y trazas de fallos. |
| Vulnerabilidades | `npm audit --audit-level=high --json` revisa dependencias de producción y desarrollo. Guarda el informe JSON con todas las severidades. |
| Compilación | Vite compila la interfaz a `dist/`. |
| Evidencia y entrega | GitHub Actions conserva los informes disponibles incluso si falla alguna etapa. Tras una ejecución aprobada publica `agrotrack-cr` con `dist/`, el servidor Express, los manifiestos npm y la documentación. |

```mermaid
flowchart TD
    A["Push, PR a main o ejecución manual"] --> B["Node.js 24 y npm ci"]
    B --> C["Vitest: unitarias e integración con Supertest"]
    C --> D["Cobertura V8"]
    D --> E["Playwright en Chromium"]
    E --> F["Auditoría npm y compilación Vite"]
    F --> G["Guardar informes disponibles"]
    G --> H{"¿Todas las verificaciones aprobadas?"}
    H -->|Sí| I["Publicar paquete de entrega"]
    H -->|No| J["Marcar la comprobación como fallida"]
```

## Criterios de aprobación e integración

- Deben pasar todos los casos ejecutados en las tres suites y la compilación. La cobertura global de ramas del servidor debe ser de al menos 80 %, según el [plan de QA](PLAN_QA.md).
- Una vulnerabilidad alta o crítica, o un error al ejecutar la auditoría, hace fallar el trabajo. Las severidades restantes se registran para revisión.
- La comprobación de GitHub Actions se llama **Verificaciones obligatorias**. Para bloquear la integración en GitHub, una regla activa para `main` debe exigir esta comprobación y el uso de pull requests. La API devolvió HTTP 403 al intentar crear la regla con la credencial de la integración. GitHub no devolvió reglas activas para `main`. Un administrador con acceso a **Settings → Rules → Rulesets** debe exigir `Verificaciones obligatorias` y una aprobación de otro integrante en los pull requests hacia `main`.
- Dependen de la instalación de npm las etapas que ejecutan código o herramientas del proyecto. Si falla una prueba, el flujo sigue con las verificaciones que todavía puedan ejecutarse. Si falla la instalación de Chromium, se omiten las pruebas de navegador y el trabajo queda fallido.

## Resultados observados

La verificación local se realizó en Linux con Node.js 24.22.3 y npm 11.19.1. Se conservaron los archivos y las aserciones de las pruebas existentes.

| Métrica | Resultado local |
| --- | --- |
| Pruebas unitarias | 39/39 |
| Pruebas de integración | 109/109 |
| Pruebas funcionales y de sistema | 5/5 después de corregir la respuesta del servidor (4/5 en la primera ejecución) |
| Cobertura de ramas del servidor | 99 % (200/202) |
| Cobertura de sentencias, funciones y líneas del servidor | 100 % |
| Vulnerabilidades conocidas según npm | 0 |
| Compilación | Aprobada. Vite emitió advertencias de Framer Motion sobre directivas `use client`. |

La primera ejecución de Playwright recibió HTML con HTTP 200 en una ruta SQLite inexistente. Vite servía `index.html` para esa ruta. Se agregó una respuesta HTTP 404 antes del middleware de Vite y se verificaron las cuatro rutas con las aserciones originales. La primera ejecución remota también registró 4 casos aprobados y 1 fallido. Actions publicó `evidencia-qa` y omitió el paquete de entrega. [Ejecución inicial](https://github.com/Cepm0/AgroTrackCR/actions/runs/48707033298)

El paquete se descomprimió en un directorio limpio, se instaló con `npm ci --omit=dev` y sirvió la interfaz compilada mediante el servidor en modo producción. La medición de cobertura repite 148 casos ya contados. Tras la corrección, Actions completó todas las etapas y publicó `evidencia-qa` y `agrotrack-cr`. [Ejecución aprobada de la rama](https://github.com/Cepm0/AgroTrackCR/actions/runs/48707123853)

Consulta la [ejecución del PR con la corrección](https://github.com/Cepm0/AgroTrackCR/actions/runs/48707154925) y las comprobaciones del commit vigente en el [PR #1](https://github.com/Cepm0/AgroTrackCR/pull/1/checks).

## Manejo de errores y evidencias

Abre la ejecución y revisa el primer paso fallido. Descarga `evidencia-qa` para consultar `unit.xml`, `integration.xml`, `playwright.xml`, `coverage/index.html`, `audit/npm-audit.json` y el informe del navegador. Playwright guarda capturas de los recorridos que las solicitan y capturas y trazas adicionales cuando falla un caso. Algunos archivos solo existen si su etapa alcanzó a generarlos.

Reproduce el paso fallido con los comandos de [PRUEBAS.md](PRUEBAS.md). Si falla un caso funcional, registra el defecto y su evidencia con [PLANTILLAS.md](PLANTILLAS.md). Lanza una nueva ejecución tras corregirlo y conserva el resultado original para mantener la trazabilidad.

## Verificación, validación y límites

Las pruebas unitarias verifican reglas de validación. Las de integración verifican contratos HTTP, sesiones y persistencia. Las de sistema recorren tareas del productor, como registrar un lote, descargar un reporte y consultar el historial de animales. Sus resultados aportan evidencia de verificación y de los flujos definidos en la [matriz de trazabilidad](PRUEBAS.md). La aceptación con productores y la revisión por pares siguen el [plan de QA](PLAN_QA.md).

La cobertura mide el servidor instrumentado. La auditoría de npm depende del catálogo de avisos conocidos. Queda pendiente ampliar la validación con productores y, según las necesidades del equipo, ejecutar el navegador en otros motores.

El repositorio no incluye un ambiente de producción configurado. Para evaluar el paquete de entrega, descomprime `agrotrack-cr.tar.gz`, ejecuta `npm ci --omit=dev` con Node.js 24 y arranca con `NODE_ENV=production npm start`. El despliegue automático queda pendiente de definir alojamiento, HTTPS y almacenamiento persistente para SQLite.
