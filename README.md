# 🔒 Central Auth

**Sistema de Autenticación Centralizado** con gestión integral de usuarios, permisos, roles y tarjetas RFID para aplicaciones externas.

### Backend

![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.2+-777BB4?style=flat-square&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Laravel Sanctum](https://img.shields.io/badge/Sanctum-Auth-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![Spatie Permission](https://img.shields.io/badge/Spatie-RBAC-00D9FF?style=flat-square&logo=laravel&logoColor=white)

### Frontend

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## 🔑 Backend - API REST

👉 **[Ver documentación API completa](BackEnd/README_BACKEND.md)**

- **Autenticación robusta** Laravel Sanctum (tokens)
- **Control de acceso basado en roles** (RBAC) Spatie Permission
- **Gestión de usuarios** perfiles y tarjetas RFID
- **Sistema de permisos jerárquico** aplicaciones externas
- **Auditoría completa** con logs detallados
- **Validación exhaustiva** en todos los endpoints

### Roles del Sistema

| Rol         | Descripción              | Permisos                           |
| ----------- | ------------------------ | ---------------------------------- |
| **admin**   | Administrador completo   | Acceso total a todos los endpoints |
| **teacher** | Docente/Gestor           | Gestionar perfiles, ver historial  |
| **student** | Estudiante (por defecto) | Acceso solo a datos propios        |

### Funcionalidades

- Registro y login seguro
- Gestión de sesiones activas
- Administración de tarjetas RFID
- Control de aplicaciones autorizadas
- Sistema de roles y permisos granular
- Historial de actividades


---

## 🎨 Frontend - Portal de Usuario
👉 **[Ver documentación frontend](FrontEnd/README_FRONTEND.md)**

<table>
  <tr>
    <td align="center"><img src="FrontEnd/readme_files/Login.png" alt="Login" width="280"/><br/><b>Inicio de Sesión</b></td>
    <td align="center"><img src="FrontEnd/readme_files/Home.png" alt="Home" width="280"/><br/><b>Dashboard</b></td>
    <td align="center"><img src="FrontEnd/readme_files/DarkMode_Desktop.png" alt="Dark Mode" width="280"/><br/><b>Modo Oscuro</b></td>
  </tr>
</table>

- **Interfaz responsive** (Desktop, Tablet, Mobile)
- **Dark mode nativo**
- **Dashboard intuitivo** con gestión de perfil
- **Reautenticación** para operaciones sensibles
- **Visualización de sesiones activas** con opción de revocación
- **Gestión de tarjetas RFID** vinculadas

**Funcionalidades:**

- Edición de perfil y datos personales
- Cambio de contraseña con validación
- Ver y revocar sesiones en dispositivos
- Consultar aplicaciones autorizadas
- Gestionar tarjetas RFID
- Historial de actividad y logins

---

## 📁 Estructura del Proyecto

```
Central-Auth/
├── BackEnd/                    # API REST (Laravel)
│   ├── app/
│   │   ├── Exceptions/         # Excepciones personalizadas
│   │   ├── Http/
│   │   │   └── Controllers/    # Controllers API
│   │   ├── Models/             # Modelos Eloquent
│   │   ├── Services/           # Lógica de negocio
│   │   └── Utils/              # Utilities
│   ├── routes/
│   │   └── api.php             # Rutas API v1
│   ├── database/
│   │   ├── migrations/         # Migraciones BD
│   │   └── seeders/            # Seeds iniciales
│   └── README.md               # Documentación API detallada
│
├── FrontEnd/                   # Portal Usuario (React)
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   ├── pages/              # Páginas principales
│   │   ├── hooks/              # Custom hooks
│   │   ├── contexts/           # Context API
│   │   ├── css/                # Estilos Tailwind
│   │   └── assets/             # Imágenes y recursos
│   └── README.md               # Documentación diseño
│
└── README.md                   # Este archivo
```
