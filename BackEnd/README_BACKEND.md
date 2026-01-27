# 🔒Central Auth - API REST

Sistema de autenticación centralizado con gestión de permisos para aplicaciones externas.

![Diseño de Base de Datos](readme_files/DataBaseDesign.png)


# 🚀 Tecnologías

![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.2+-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Sanctum](https://img.shields.io/badge/Laravel_Sanctum-Auth-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![Spatie](https://img.shields.io/badge/Spatie_Permission-RBAC-00D9FF?style=for-the-badge&logo=laravel&logoColor=white)

# 🙍🏻‍♂️ Roles API

Controlan el acceso a los endpoints de la API:

- **admin**: Acceso completo
- **teacher**: Gestionar perfiles
- **student**: Acceso solo a sus datos (rol por defecto)


# 📄Documentación API
Se pueden probar estops endpoints con el postman en test_postman siempre actualizado

## Autenticación

La API usa **Laravel Sanctum** con tokens Bearer.

### Registro

**⚠️ Permisos requeridos:** Solo usuarios con rol `admin` o `teacher` pueden registrar nuevos usuarios.

```http
POST /api/v1/register
Content-Type: application/json
Authorization: Bearer {token}

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "12345678",
  "password_confirmation": "12345678"
}
```

**Respuesta:**

```json
{
    "user": {
        "id": 1,
        "email": "juan@example.com",
        "roles": ["student"],
        "profile": {
            "id": 1,
            "name": "Juan Pérez"
        }
    },
    "token": "1|abc123def456..."
}
```

### Login

```http
POST /api/v1/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "12345678"
}
```

### Usar el Token

En todas las peticiones autenticadas, incluir el header:

```
Authorization: Bearer 1|abc123def456...
Accept: application/json
```

### Logout

```http
POST /api/v1/logout
Authorization: Bearer {token}
```

---

## Endpoints de la API

Base URL: `url/api/v1`

### Auth

| Método | Endpoint    | Descripción             | Autenticación | Permisos          |
| ------ | ----------- | ----------------------- | ------------- | ----------------- |
| POST   | `/register` | Registrar nuevo usuario | Sí            | `admin`, `teacher`|
| POST   | `/login`    | Iniciar sesión          | No            | -                 |
| POST   | `/logout`   | Cerrar sesión           | Sí            | -                 |
| GET    | `/me`       | Obtener usuario actual  | Sí            | -                 |

---

### Endpoints de Usuario (Estudiantes)

**Permisos:** Todos los usuarios autenticados pueden acceder a sus propios datos

#### Mi Usuario

| Método | Endpoint        | Descripción                   | Parámetros                           |
| ------ | --------------- | ----------------------------- | ------------------------------------ |
| GET    | `/me`           | Información básica del token  | -                                    |
| GET    | `/current-user` | Información completa del user | -                                    |
| PUT    | `/my-user`      | Actualizar mi cuenta          | `email?, password?`                  |

#### Mi Perfil

| Método | Endpoint      | Descripción          | Parámetros |
| ------ | ------------- | -------------------- | ---------- |
| GET    | `/my-profile` | Ver mi perfil        | -          |
| PUT    | `/my-profile` | Actualizar mi perfil | `name?`    |

#### Mis Sesiones

| Método | Endpoint                        | Descripción          | Parámetros |
| ------ | ------------------------------- | -------------------- | ---------- |
| GET    | `/sessions`                     | Listar mis sesiones  | -          |
| POST   | `/sessions/{sessionId}/delete`  | Eliminar una sesión  | -          |

**Nota:** Las sesiones representan los tokens activos del usuario.

#### Mi Historial

| Método | Endpoint             | Descripción              | Parámetros                                        |
| ------ | -------------------- | ------------------------ | ------------------------------------------------- |
| GET    | `/my-history`        | Ver mi historial de logs | `?action=, ?date_from=, ?date_to=, ?page=`        |
| DELETE | `/my-history/{id}`   | Eliminar log propio      | -                                                 |

#### Mis Tarjetas

| Método | Endpoint          | Descripción          | Parámetros          |
| ------ | ----------------- | -------------------- | ------------------- |
| GET    | `/my-cards`       | Ver mis tarjetas     | `?lost=, ?active=`  |
| PUT    | `/my-cards/{id}`  | Actualizar mi tarjeta| `lost?, active?`    |

**Nota:** Los usuarios solo pueden ver y actualizar sus propias tarjetas, no eliminarlas.

#### Mis Aplicaciones

| Método | Endpoint   | Descripción                     | Parámetros |
| ------ | ---------- | ------------------------------- | ---------- |
| GET    | `/my-apps` | Ver apps a las que tengo acceso | -          |

**Respuesta:** Lista de aplicaciones basadas en los permisos asignados al perfil del usuario.

---

### Users

**Permisos:** Solo `admin`

| Método | Endpoint     | Descripción        | Parámetros                                                                 |
| ------ | ------------ | ------------------ | -------------------------------------------------------------------------- |
| GET    | `/user`      | Listar usuarios    | `?email=, ?search=, ?sort=, ?order=, ?page=, ?perPage=, ?includes=profile` |
| POST   | `/user`      | Crear usuario      | `email, password, password_confirmation`                                   |
| GET    | `/user/{id}` | Ver usuario        | -                                                                          |
| PUT    | `/user/{id}` | Actualizar usuario | `email?, password?`                                                        |
| DELETE | `/user/{id}` | Eliminar usuario   | -                                                                          |

---

### Profiles

**Permisos:** `admin` o `teacher` para gestión completa, `student` para sus propios datos

| Método | Endpoint        | Descripción       | Parámetros                                                      |
| ------ | --------------- | ----------------- | --------------------------------------------------------------- |
| GET    | `/profile`      | Listar perfiles   | `?user_id=, ?name=, ?search=, ?includes=user,cards,permissions` |
| POST   | `/profile`      | Crear perfil      | `name, user_id`                                                 |
| GET    | `/profile/{id}` | Ver perfil        | `?includes=user,cards,permissions`                              |
| PUT    | `/profile/{id}` | Actualizar perfil | `name?, user_id?`                                               |
| DELETE | `/profile/{id}` | Eliminar perfil   | -                                                               |

---

### Cards

**Permisos:** Todos los usuarios autenticados

| Método | Endpoint     | Descripción        | Parámetros                                               |
| ------ | ------------ | ------------------ | -------------------------------------------------------- |
| GET    | `/card`      | Listar tarjetas    | `?lost=, ?active=, ?includes=profile, ?page=, ?perPage=` |
| POST   | `/card`      | Crear tarjeta      | `uid, lost, active, profile_id`                          |
| GET    | `/card/{id}` | Ver tarjeta        | -                                                        |
| PUT    | `/card/{id}` | Actualizar tarjeta | `uid?, lost?, active?`                                   |
| DELETE | `/card/{id}` | Eliminar tarjeta   | -                                                        |

**Validación:** El `uid` debe ser único.

---

### Apps

**Permisos:** Solo `admin` para gestión

| Método | Endpoint    | Descripción         | Parámetros                                              |
| ------ | ----------- | ------------------- | ------------------------------------------------------- |
| GET    | `/app`      | Listar aplicaciones | `?name=, ?active=, ?search=, ?include=permissions.role` |
| POST   | `/app`      | Crear app           | `name, active, client_secret`                           |
| GET    | `/app/{id}` | Ver app             | -                                                       |
| PUT    | `/app/{id}` | Actualizar app      | `name?, active?, client_secret?`                        |
| DELETE | `/app/{id}` | Eliminar app        | -                                                       |

---

### Roles

**Permisos:** Solo `admin`

| Método | Endpoint     | Descripción          | Parámetros                               |
| ------ | ------------ | -------------------- | ---------------------------------------- |
| GET    | `/role`      | Listar roles de apps | `?search=, ?sort=, ?include=permissions` |
| POST   | `/role`      | Crear rol            | `name, description?`                     |
| GET    | `/role/{id}` | Ver rol              | -                                        |
| PUT    | `/role/{id}` | Actualizar rol       | `name?, description?`                    |
| DELETE | `/role/{id}` | Eliminar rol         | -                                        |

**Nota:** Estos son roles para las **aplicaciones externas**, no roles del sistema.

---

### Permissions

**Permisos:** Solo `admin`

| Método | Endpoint           | Descripción      | Parámetros                                                |
| ------ | ------------------ | ---------------- | --------------------------------------------------------- |
| GET    | `/permission`      | Listar permisos  | `?include=profile,app,role, ?filter[id_profile]=, ?sort=` |
| POST   | `/permission`      | Crear permiso    | `id_profile, id_app, id_role`                             |
| GET    | `/permission/{id}` | Ver permiso      | -                                                         |
| DELETE | `/permission/{id}` | Eliminar permiso | -                                                         |

---

### Logs

**Permisos:** `admin` para todos los logs, usuarios para sus propios logs

| Método | Endpoint      | Descripción           | Parámetros                                                 |
| ------ | ------------- | --------------------- | ---------------------------------------------------------- |
| GET    | `/log`        | Listar todos los logs | `?action=, ?id_profile=, ?search=, ?date_from=, ?date_to=` |
| GET    | `/my-history` | Mis logs              | `?action=, ?date_from=, ?date_to=, ?page=, ?perPage=`      |
| POST   | `/log`        | Crear log             | `action, id_profile, date`                                 |
| GET    | `/log/{id}`   | Ver log               | -                                                          |
| PUT    | `/log/{id}`   | Actualizar log        | `action?`                                                  |
| DELETE | `/log/{id}`   | Eliminar log          | -                                                          |

---

## Parámetros Comunes

### Paginación

- `page`: Número de página (por defecto: 1)
- `perPage`: Resultados por página (min: 10, max: 50)

### Ordenación

- `sort`: Campo para ordenar (`id`, `name`, `email`, etc.)
- `order`: Dirección (`asc` o `desc`)

### Includes

- `includes` o `include`: Relaciones a cargar (separadas por comas)
    - Ejemplo: `?includes=user,cards,permissions`

### Filtros

- Varían según el endpoint
- Generalmente: `?nombre_campo=valor`

---

## Respuestas de Error

### 401 Unauthorized

```json
{
    "message": "Unauthenticated."
}
```

### 403 Forbidden

```json
{
    "message": "This action is unauthorized."
}
```

### 404 Not Found

```json
{
    "message": "La tarjeta con ID '99999' no fue encontrada.",
    "error": "CARD_NOT_FOUND"
}
```

### 422 Validation Error

```json
{
    "message": "Validation failed",
    "errors": {
        "email": ["El correo electrónico es obligatorio."],
        "password": ["La contraseña debe tener al menos 8 caracteres."]
    }
}
```
---

## Información adicional

Esta documentación ha sido creada utilizando IA para automatizar el proceso y poder aportar a nuestros compañeros de DAM una 'chuleta' donde puedan comprender el funcionamiento de nuestra API REST de forma sencilla.
