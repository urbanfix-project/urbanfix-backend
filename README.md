# UrbanFix Solutions | Backend

API REST de **UrbanFix Solutions**, una plataforma web que conecta clientes que necesitan servicios de reparación y mantenimiento con técnicos especializados.

Proyecto colaborativo desarrollado en **Talently Lab**, con el objetivo de construir un MVP que centralice la gestión de solicitudes de servicio y facilite la asignación de trabajos.

## Demo y documentación

- [Swagger — API desplegada en Render](https://urbanfix-backend-7k4q.onrender.com/api-docs/)
- [Health Check](https://urbanfix-backend-7k4q.onrender.com/health)

## Funcionalidades

| Rol | Funcionalidades |
| --- | --- |
| Cliente | Crear solicitudes de servicio y consultar sus estados. |
| Técnico | Consultar trabajos disponibles según su especialidad, aceptar solicitudes y rechazar trabajos asignados. |
| Administrador | Consultar usuarios y solicitudes, filtrar por estado y gestionar estados de servicio. |

La API incluye registro e inicio de sesión, gestión del perfil, autenticación JWT, control de acceso por roles y validación de datos.

## Tecnologías utilizadas

- **Backend:** Node.js, Express.js, JavaScript (ES Modules)
- **Base de datos:** PostgreSQL alojado en Supabase
- **ORM:** Prisma 7
- **Autenticación:** JWT y bcryptjs
- **Validaciones:** Joi
- **Documentación:** Swagger / OpenAPI 3.0
- **Herramientas:** Morgan, CORS, Dotenv y Nodemon
- **Testing:** Postman
- **Deploy:** Render

## Arquitectura

El backend utiliza una arquitectura modular con separación de responsabilidades:

```text
Routes → Controllers → Services → Prisma ORM → PostgreSQL
```

## Estructura del proyecto

```text
urbanfix-backend/
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.js
├── src/
│   ├── config/          # Prisma y Swagger
│   ├── docs/            # Documentación OpenAPI
│   ├── middlewares/     # Autenticación y validaciones
│   ├── modules/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── serviceRequests/
│   │   └── users/
│   ├── utils/
│   ├── api.routes.js
│   └── app.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── prisma7.config.ts
└── README.md
```

### Reglas de negocio destacadas

- Cada cliente consulta únicamente sus propias solicitudes.
- Los técnicos visualizan solicitudes pendientes, sin asignar y correspondientes a su profesión.
- La asignación utiliza una actualización condicional de Prisma para evitar que dos técnicos acepten el mismo trabajo.
- Solo el técnico asignado puede rechazar una solicitud aceptada. En ese caso, se libera la asignación y la solicitud queda rechazada.
- Las contraseñas se almacenan mediante hashing y las rutas protegidas requieren un token JWT válido.

## Instalación local

**Requisitos:** Node.js 22.12+ (rama 22 LTS), npm y acceso a una base de datos PostgreSQL de desarrollo.

### 1. Clonar el repositorio e instalar dependencias

```bash
git clone https://github.com/urbanfix-project/urbanfix-backend.git
cd urbanfix-backend
npm install
```

### 2. Configurar las variables de entorno

Crear un archivo `.env` a partir de `.env.example` y configurar las variables:

```env
PORT=3001
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
JWT_SECRET="replace_with_a_secure_secret"
```

`DATABASE_URL` se utiliza para la conexión del backend y `DIRECT_URL` para las migraciones. El puerto es opcional y toma el valor `3001` por defecto. No compartir ni versionar credenciales reales.

### 3. Configurar Prisma

Generar el cliente Prisma y aplicar las migraciones sobre una base de desarrollo:

```bash
npx prisma generate --config prisma7.config.ts
npx prisma migrate deploy --config prisma7.config.ts
```

### 4. Levantar el servidor

```bash
npm run dev
```

- API local: http://localhost:3001/api
- Swagger local: http://localhost:3001/api-docs/

## Endpoints principales

| Método | Endpoint | Acceso |
| --- | --- | --- |
| GET | `/health` | Público |
| POST | `/api/auth/register` | Público |
| POST | `/api/auth/login` | Público |
| GET / PATCH | `/api/users/me` | Autenticado |
| POST | `/api/service-requests` | Cliente |
| GET | `/api/service-requests/mine` | Cliente |
| GET | `/api/service-requests/available` | Técnico |
| PATCH | `/api/service-requests/:id/accept` | Técnico |
| PATCH | `/api/service-requests/:id/reject` | Técnico |
| GET | `/api/admin/users` | Admin |
| GET | `/api/admin/service-requests` | Admin |
| PATCH | `/api/admin/service-requests/:id/status` | Admin |

Para acceder a las rutas protegidas, incluir el token obtenido al iniciar sesión:

```http
Authorization: Bearer <token>
```

Los detalles de cada operación, parámetros y respuestas están disponibles en Swagger.

## Testing

Se realizaron pruebas funcionales manuales con Postman y verificaciones de persistencia en PostgreSQL, incluyendo autenticación, permisos por rol, aceptación y rechazo de solicitudes y gestión administrativa.

## Equipo

Proyecto desarrollado en Talently Lab mediante trabajo colaborativo entre Backend, Frontend, UX/UI, QA y Project Management.

**Responsable de Backend: M. Daniela Rios Valencia.**
