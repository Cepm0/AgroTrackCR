# Actividad 2 · Pruebas cruzadas entre grupos

**Prioridad:** muy alta · **WBS:** 1.6.4 (registro de defectos), 1.6.2 (pruebas de sistema)

Dos direcciones de trabajo, cada una con su evidencia:

- **A. Recibidas:** otro grupo probó AgroTrack CR. Registramos sus defectos, los corregimos y los reprobamos.
- **B. Realizadas:** nosotros probamos la aplicación del grupo asignado y le entregamos un informe.

## 1. Datos del intercambio ⏳ pendiente

| Campo | Recibidas (A) | Realizadas (B) |
| --- | --- | --- |
| Grupo | | |
| Aplicación probada | AgroTrack CR | |
| Versión / commit / URL | | |
| Fechas de ejecución | | |
| Personas que probaron | | |
| Medio de entrega del informe | | |
| Ubicación del informe original | `docs/evidencias/cruzadas/recibido/` | `docs/evidencias/cruzadas/enviado/` |

## 2. A · Defectos recibidos sobre AgroTrack CR

Flujo para cada defecto: **registrar → clasificar → corregir en una rama `fix/DEF-xx` → PR revisado → reprobar → cerrar**. Abrir un Issue en GitHub por defecto y mencionar el número en el commit (`Corregir DEF-04 … (#12)`) para que la trazabilidad quede en el repositorio.

Numerar a partir del **siguiente DEF libre** en [PRUEBAS.md](../PRUEBAS.md) §8 (DEF-04 a DEF-06 los encontró OWASP ZAP el 13/12/2026).

| ID | Issue | Reportado por | Historia / caso | Descripción | Severidad propuesta | Severidad acordada | ¿Es defecto? | Commit de corrección | Reprueba (fecha, resultado) | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DEF-xx | | | | | | | | | | |
| DEF-xx | | | | | | | | | | |

**Si un hallazgo no se acepta** (comportamiento esperado, fuera de alcance o duplicado), dejarlo en la tabla con "¿Es defecto? = No" y el motivo. No se borra.

**Reprueba:** repetir los pasos exactos del informe en la versión corregida, adjuntar captura y, si es posible, añadir una prueba automatizada que falle antes de la corrección y pase después (como IT-DEP-01 a 05 para DEF-03). Indicar el ID de esa prueba en la columna *Reprueba*.

### Resumen de lo recibido

| Severidad | Reportados | Aceptados | Corregidos | Verificados | Abiertos |
| --- | --- | --- | --- | --- | --- |
| Crítica | | | | | |
| Alta | | | | | |
| Media | | | | | |
| Baja | | | | | |
| **Total** | | | | | |

## 3. B · Pruebas que realizamos al grupo asignado

### 3.1 Plan breve

| Aspecto | Qué hacer |
| --- | --- |
| Alcance | Las historias de usuario que el grupo indique como terminadas |
| Técnicas | Partición de equivalencia y valores límite en formularios; pruebas de flujo de extremo a extremo; pruebas exploratorias de 30 min por persona; control de acceso con dos cuentas |
| Entorno | Navegador, sistema operativo y URL o commit probado |
| Severidad | Misma escala que nuestro [PLAN_QA.md](../PLAN_QA.md) §3.4 |

### 3.2 Casos ejecutados

| ID | Historia | Caso | Datos de entrada | Resultado esperado | Resultado obtenido | Aprobado (Sí/No) | Evidencia |
| --- | --- | --- | --- | --- | --- | --- | --- |
| XC-01 | | | | | | | |
| XC-02 | | | | | | | |

Casos sugeridos que suelen encontrar defectos: campos vacíos y solo espacios; números negativos, cero y muy grandes; fechas futuras y 29 de febrero; textos con acentos, ñ y emojis; doble clic en *Guardar*; recargar la página a mitad de un formulario; abrir un registro de otra cuenta cambiando el ID en la URL; cerrar sesión y usar el botón *Atrás*.

### 3.3 Defectos reportados al otro grupo

| ID | Historia / caso | Pasos | Esperado | Observado | Severidad | Evidencia |
| --- | --- | --- | --- | --- | --- | --- |
| XD-01 | | | | | | |

### 3.4 Seguimiento

Si el otro grupo corrige y pide reprueba, registrar fecha y resultado aquí.

## 4. Evidencia que hay que conservar

- Informe recibido tal como llegó (PDF, correo exportado o enlace a Issues) — C-09.
- Issue y commit de cada corrección — C-10.
- Capturas de cada reprueba.
- Informe enviado al otro grupo y confirmación de recepción.
