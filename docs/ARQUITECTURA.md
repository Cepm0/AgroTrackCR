# Arquitectura y modelo de datos · AgroTrack CR

Documento de diseño (WBS 1.4). Describe la solución tal como está implementada; donde difiere de la propuesta del primer entregable, se indica.

## 1. Arquitectura en tres capas

```mermaid
flowchart LR
  subgraph Presentación["Capa de presentación (navegador)"]
    UI["React 19<br/>src/main.jsx · src/Animals.jsx"]
  end
  subgraph Negocio["Capa de lógica de negocio (Node.js)"]
    API["Express 5<br/>server/app.js · server/animals.js"]
    VAL["Validación<br/>server/validation.js"]
    AUTH["Sesiones y control de acceso"]
  end
  subgraph Persistencia["Capa de persistencia"]
    DB[("SQLite<br/>data/agrotrack.sqlite")]
  end
  UI -- "fetch JSON /api/* (cookie de sesión)" --> API
  API --> VAL
  API --> AUTH
  API -- "consultas preparadas" --> DB
```

- **Un solo proceso y un solo origen.** `server/index.js` crea la API y, en el mismo servidor, sirve la interfaz: en desarrollo con el middleware de Vite y en producción con los archivos compilados de `dist/`. Al compartir origen no hace falta CORS y la cookie de sesión funciona sin configuración extra.
- **Las reglas de negocio viven en el servidor.** La interfaz valida para guiar al usuario, pero el servidor vuelve a validar todo; las pruebas de integración lo comprueban sin pasar por la interfaz.
- **Navegación sin router.** La interfaz cambia de pantalla con un estado `page`; no hay URLs por pantalla.

### Stack tecnológico

| Componente | Propuesta | Implementado | Motivo del cambio |
| --- | --- | --- | --- |
| Frontend | React | React 19, Vite 6, motion, lucide-react | — |
| Backend | Node.js + Express | Node.js ≥ 24 + Express 5 | — |
| Base de datos | PostgreSQL | SQLite integrado (`node:sqlite`) | Permite ejecutar y probar el MVP sin instalar un servidor de base de datos. PostgreSQL **no está implementado**. |
| Pruebas | Vitest, Supertest, Playwright | Las tres | — |
| Documentación de API | OpenAPI | [openapi.yaml](openapi.yaml) (OpenAPI 3.1) | — |

## 2. Módulos

| Módulo (WBS 1.5) | Servidor | Interfaz |
| --- | --- | --- |
| Perfil del productor y finca | `PUT /api/profile`, `GET /api/me` | Mi perfil |
| Lotes | `GET/POST /api/lots`, `PUT /api/lots/:id` | Mis lotes |
| Eventos de trazabilidad | `GET /api/events`, `POST /api/lots/:id/events` | Actividades |
| Historial | `GET /api/events` (más reciente primero) | Actividades (filtros por lote y tipo) |
| Reporte | `GET /api/lots/:id/report` (más antiguo primero) | Reportes (descarga `.txt`) |
| Autenticación | `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/logout` | Pantalla de acceso |
| Animales (ampliación) | `/api/animals/*` | Animales |

Contrato completo de cada operación: [openapi.yaml](openapi.yaml).

## 3. Flujo de una petición

1. Las cabeceras de seguridad (`X-Content-Type-Options`, `Referrer-Policy`) se añaden a toda respuesta.
2. Las escrituras (no GET) con una cabecera `Origin` distinta del propio sitio se rechazan con 403 (protección CSRF).
3. `POST /api/auth/:action` (registro e inicio de sesión) se atiende **antes** del control de sesión.
4. El resto de `/api` exige una cookie `agro_session` válida y no vencida; si no, responde 401. Con sesión, `req.user` queda disponible.
5. Cada consulta incluye `user_id = req.user.id`. Un registro de otro productor no se encuentra y responde **404** (no 403, para no revelar que existe).
6. Errores: JSON mal formado → 400; cuerpo de más de 40 kB → 413; error inesperado → 500 con un mensaje genérico.

## 4. Modelo de datos

Las tablas guardan los campos de negocio como JSON en una columna `data`. Solo los identificadores, el propietario (y la identificación del animal, para la unicidad) son columnas reales. Las tablas se crean al arrancar con `CREATE TABLE IF NOT EXISTS`, por lo que actualizar la app no borra datos.

### 4.1 Diagrama entidad-relación

```mermaid
erDiagram
  USERS ||--o{ SESSIONS : "abre"
  USERS ||--o{ LOTS : "es dueño de"
  USERS ||--o{ EVENTS : "registra"
  LOTS ||--o{ EVENTS : "tiene"
  USERS ||--o{ ANIMALS : "es dueño de"
  ANIMALS ||--o{ ANIMAL_EVENTS : "tiene"
  USERS ||--o{ ANIMAL_EVENTS : "registra"
  USERS {
    TEXT id PK
    TEXT email UK
    TEXT name
    TEXT password "sal:hash scrypt"
    TEXT profile "JSON: finca"
  }
  SESSIONS {
    TEXT token PK
    TEXT user_id FK
    INTEGER expires "ms desde 1970"
  }
  LOTS {
    TEXT id PK "AT-XXXXXXXX"
    TEXT user_id FK
    TEXT data "JSON"
  }
  EVENTS {
    TEXT id PK
    TEXT lot_id FK
    TEXT user_id FK
    TEXT data "JSON"
  }
  ANIMALS {
    TEXT id PK "AN-uuid"
    TEXT user_id FK
    TEXT tag "único por productor"
    TEXT data "JSON"
  }
  ANIMAL_EVENTS {
    TEXT id PK
    TEXT animal_id FK
    TEXT user_id FK
    TEXT data "JSON"
  }
```

Las relaciones son lógicas: el código las mantiene, pero no hay restricciones `FOREIGN KEY` declaradas en las tablas. La finca no es una tabla aparte: cada productor tiene una sola finca, guardada en `users.profile`.

### 4.2 Diccionario de datos

**users**
| Campo | Tipo | Regla |
| --- | --- | --- |
| id | TEXT (UUID) | Generado por el servidor |
| email | TEXT, único | Formato de correo; se guarda en minúsculas |
| name | TEXT | Obligatorio, 1–150 caracteres |
| password | TEXT | `sal:hash` (scrypt, sal de 16 bytes, clave de 64 bytes). Contraseña de 8–128 caracteres |
| profile.farm | texto | Nombre de la finca; 1–150 caracteres. Obligatorio para crear lotes y animales |
| profile.location | texto | 1–150 caracteres |
| profile.area | número | Hectáreas; > 0 y ≤ 100 000 |
| profile.phone | texto | Opcional; 8–25 caracteres entre dígitos, espacios, `+`, `(`, `)` y `-` |

**sessions**
| Campo | Tipo | Regla |
| --- | --- | --- |
| token | TEXT | 32 bytes aleatorios en hexadecimal; viaja en la cookie `agro_session` |
| user_id | TEXT | Productor dueño de la sesión |
| expires | INTEGER | Fecha de creación + 24 h |

**lots** (`data`)
| Campo | Tipo | Regla |
| --- | --- | --- |
| id | TEXT | `AT-` + 8 caracteres hexadecimales en mayúscula, generado por el servidor |
| name | texto | 1–80 caracteres |
| crop | texto | Cultivo; 1–80 caracteres |
| area | número | Hectáreas; > 0 y ≤ 100 000 |
| date | `YYYY-MM-DD` | Fecha de inicio; no futura; no posterior a eventos existentes |
| status | texto | `En producción`, `En cosecha`, `En preparación` o `Finalizado` |

**events** (`data`)
| Campo | Tipo | Regla |
| --- | --- | --- |
| type | texto | `Cosecha`, `Insumo` o `Actividad` |
| date | `YYYY-MM-DD` | Entre la fecha de inicio del lote y hoy |
| description | texto | 1–1000 caracteres |
| quantity | número | Cosecha e insumo: > 0 y ≤ 100 000 000. No se guarda en actividades |
| unit | texto | Cosecha e insumo: `kg`, `g`, `L`, `mL` o `unidades` |
| input | texto | Solo insumo: nombre del producto, 1–150 caracteres |

**animals** (`tag` + `data`)
| Campo | Tipo | Regla |
| --- | --- | --- |
| id | TEXT | `AN-` + UUID |
| tag | TEXT | Identificación o arete; 1–40 caracteres; se guarda en mayúsculas; única por productor |
| name | texto | 1–100 caracteres |
| species | texto | `Bovino`, `Porcino`, `Ovino`, `Caprino`, `Equino`, `Ave` u `Otro` |
| breed | texto | Opcional, ≤ 100 caracteres |
| sex | texto | `Hembra`, `Macho` o `Sin determinar` |
| date | `YYYY-MM-DD` | Ingreso; no futuro; no posterior a eventos existentes |
| birthDate | `YYYY-MM-DD` | Opcional; no posterior al ingreso |
| status | texto | `Activo`, `Vendido` o `Fallecido` |
| weight | número o null | Peso de referencia en kg; > 0 y ≤ 100 000 |
| notes | texto | Opcional, ≤ 1000 caracteres |

**animal_events** (`data`)
| Campo | Tipo | Regla |
| --- | --- | --- |
| type | texto | `Vacunación`, `Desparasitación`, `Revisión veterinaria`, `Alimentación`, `Reproducción`, `Traslado` u `Otro` |
| date | `YYYY-MM-DD` | Entre el ingreso del animal y hoy |
| description | texto | 1–1000 caracteres |
| weight | número o null | Peso observado; no modifica el peso de referencia de la ficha |

**Fechas:** se guardan como texto `YYYY-MM-DD` y se comparan como texto. "Hoy" se calcula en la zona horaria `America/Costa_Rica`.

## 5. Diseño de seguridad

| Amenaza | Control implementado | Prueba |
| --- | --- | --- |
| Robo de contraseñas desde la base | scrypt con sal aleatoria por contraseña; comparación en tiempo constante | IT-AUTH-02 |
| Adivinar contraseñas | Bloqueo de 15 min tras 20 fallos desde la misma IP; mismo mensaje para correo inexistente y contraseña incorrecta | IT-AUTH-05, 09 |
| Robo de la sesión con JavaScript | Cookie `HttpOnly`, `SameSite=Lax`, `Secure` con `SECURE_COOKIES=true` | IT-AUTH-01 |
| Sesión olvidada | Vence a las 24 h; el cierre de sesión la borra del servidor | IT-AUTH-07, 08 |
| Acceso a datos de otro productor (IDOR) | `user_id` en cada consulta; respuesta 404 | IT-SEG-01 a 03, `security.spec.js` |
| CSRF | Rechazo de escrituras con `Origin` ajeno + `SameSite=Lax` | IT-SEG-06 |
| Inyección SQL | Consultas preparadas con parámetros | IT-LOTE-09 |
| Abuso con cuerpos grandes | Límite de 40 kB por petición (413) | IT-SEG-08 |
| Descarga de la base de datos | `fs.deny` en Vite para `data/` y `*.sqlite`; en producción solo se sirve `dist/` | Navegador: base no descargable |
| Tráfico sin cifrar | Requiere HTTPS en el despliegue | **Pendiente** |

Roles: solo existe el rol de productor. La APIV no tiene una vista de administración.

## 6. Glosario

| Término | Significado |
| --- | --- |
| APIV | Asociación de Productores Independientes del Valle (organización ficticia del proyecto) |
| Finca / unidad productiva | Terreno del productor; en el MVP cada productor tiene una |
| Lote | Parte de la finca con un cultivo, una fecha de inicio y un estado; tiene un identificador `AT-…` |
| Evento de trazabilidad | Registro fechado sobre un lote: cosecha, aplicación de insumo u otra actividad |
| Insumo | Producto aplicado al cultivo (abono, fertilizante, plaguicida, etc.) |
| Historial | Lista de eventos del productor, del más reciente al más antiguo |
| Reporte de trazabilidad | Resumen de un lote (productor, finca, cultivo y eventos en orden cronológico), descargable como `.txt`. No es una certificación oficial |
| Ficha de animal | Registro individual de un animal con su identificación o arete |
