# Actividad 1 · Validación con usuarios finales (OE-6)

**Prioridad:** muy alta · **WBS:** 1.7.1.2, 1.7.1.3, 1.7.2 · **Meta del OE-6:** ≥ 80 % de las tareas completadas sin ayuda, con al menos 3 participantes.

## 1. Objetivo

Comprobar con productores o representantes del sector que pueden usar AgroTrack CR para registrar y consultar la trazabilidad de un lote sin ayuda, medir la usabilidad y obtener la aceptación del MVP.

## 2. Preparación (antes de la primera sesión)

- [ ] Confirmar 3 participantes (mínimo) y la fecha de cada sesión. Pueden ser productores, técnicos de una cooperativa o familiares que trabajen en una finca.
- [ ] Versión a evaluar: URL desplegada (actividad 7) o laptop con `npm run dev`. Anotar el commit (`git rev-parse --short HEAD`).
- [ ] Una cuenta nueva por participante; nunca usar sus datos reales sin consentimiento. Pueden inventar el nombre de la finca.
- [ ] Imprimir o tener a mano: consentimiento, hoja de tareas, cuestionario SUS y registro de sesión.
- [ ] Roles: **moderador** (lee las tareas, no ayuda salvo que lo pidan) y **observador** (cronometra y anota).
- [ ] Cronómetro y, si hay consentimiento, grabación de pantalla.

## 3. Consentimiento (leer en voz alta)

> Estamos evaluando una aplicación, no a usted. Si algo no se entiende, es un problema de la aplicación. La sesión dura unos 20 minutos. No guardaremos su nombre; usaremos un código (P1, P2, P3). Con su permiso grabaremos la pantalla, sin su rostro. Puede detenerse cuando quiera. ¿Está de acuerdo?

Registrar: código del participante · acepta participar (Sí/No) · acepta grabación de pantalla (Sí/No).

## 4. Tareas

Leer cada tarea tal cual, sin indicar dónde hacer clic.

| ID | Tarea que se lee al participante | Historias | Criterio de éxito |
| --- | --- | --- | --- |
| T1 | "Cree una cuenta y registre los datos de su finca." | HU-01, HU-02, HU-11 | Perfil guardado con nombre de finca, ubicación y área |
| T2 | "Registre un lote de café de 2 hectáreas." | HU-03 | El lote aparece en *Mis lotes* |
| T3 | "Anote que hoy cosechó 80 kg en ese lote." | HU-05 | La cosecha aparece en el historial |
| T4 | "Anote que aplicó 50 kg de abono orgánico en ese lote." | HU-06 | El insumo aparece en el historial |
| T5 | "Genere el reporte de ese lote y descárguelo." | HU-09, HU-10 | Archivo `.txt` descargado con la cosecha y el insumo |
| T6 | (Opcional, ampliación CC-02) "Registre una vaca y anote una vacunación." | AN-01, AN-03 | El evento aparece en la ficha del animal |

**Se cuenta como "sin ayuda"** si el participante termina sin que el moderador le indique qué hacer. Preguntas de aclaración del enunciado no cuentan como ayuda.

## 5. Registro por sesión

Copiar una tabla por participante. Guardar los originales en `docs/evidencias/usuarios/`.

### Sesión P1 ⏳ pendiente

Fecha · moderador · observador · perfil del participante (rol, cultivo, años de experiencia, uso de celular) · dispositivo y navegador · commit

| Tarea | Sin ayuda (Sí/No) | Ayuda solicitada | Errores | Tiempo (min) | Comentarios |
| --- | --- | --- | --- | --- | --- |
| T1 | | | | | |
| T2 | | | | | |
| T3 | | | | | |
| T4 | | | | | |
| T5 | | | | | |
| T6 | | | | | |

Citas textuales relevantes:

### Sesión P2 ⏳ pendiente

(misma tabla)

### Sesión P3 ⏳ pendiente

(misma tabla)

## 6. Cuestionario SUS (System Usability Scale)

Al final de cada sesión. Escala de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo).

| # | Afirmación | P1 | P2 | P3 |
| --- | --- | --- | --- | --- |
| 1 | Creo que me gustaría usar esta aplicación con frecuencia. | | | |
| 2 | La aplicación me pareció innecesariamente compleja. | | | |
| 3 | La aplicación me pareció fácil de usar. | | | |
| 4 | Creo que necesitaría ayuda de una persona con conocimientos técnicos para usarla. | | | |
| 5 | Las funciones de la aplicación están bien integradas. | | | |
| 6 | La aplicación tiene demasiadas inconsistencias. | | | |
| 7 | Imagino que la mayoría de las personas aprenderían a usarla rápidamente. | | | |
| 8 | La aplicación me pareció muy difícil de usar. | | | |
| 9 | Me sentí seguro(a) usando la aplicación. | | | |
| 10 | Tuve que aprender muchas cosas antes de poder usarla. | | | |
| | **Puntaje SUS** | | | |

**Cálculo:** ítems impares → (respuesta − 1); ítems pares → (5 − respuesta). Sumar los 10 valores y multiplicar por 2,5. Resultado de 0 a 100; 68 es el promedio de referencia habitual.

Preguntas abiertas: ¿Qué fue lo más útil? ¿Qué fue lo más difícil? ¿Usaría esto en su finca? ¿Qué le falta?

## 7. Consolidado (completar al terminar las 3 sesiones)

| Indicador | Fórmula | Resultado | Meta | ¿Cumple? |
| --- | --- | --- | --- | --- |
| Efectividad | tareas completadas sin ayuda ÷ tareas intentadas × 100 | | ≥ 80 % | |
| Eficiencia | tiempo promedio por tarea (min) | | — | |
| Errores | errores totales ÷ participantes | | — | |
| Satisfacción | promedio de los puntajes SUS | | ≥ 68 | |

**Hallazgos de usabilidad:** cada problema observado se registra como defecto (plantilla en [PLANTILLAS.md](../PLANTILLAS.md) §3) con ID `USA-xx`, la tarea donde ocurrió y cuántos participantes lo sufrieron.

| ID | Tarea | Participantes afectados | Descripción | Severidad | Decisión (corregir ahora / backlog) |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 8. Aceptación

Con los resultados, completar el acta de aceptación del MVP ([PLANTILLAS.md](../PLANTILLAS.md) §6) y archivarla en [08_CIERRE.md](08_CIERRE.md). Si la efectividad es menor al 80 %, el acta se firma como "Aceptado con observaciones" o "Rechazado" y se documentan las acciones.

## 9. Evidencia que hay que conservar

- Consentimientos (sin nombres si no hay autorización).
- Registros de sesión y cuestionarios SUS (`docs/evidencias/usuarios/`).
- Grabaciones o capturas (C-08 del plan).
- Commit evaluado.
