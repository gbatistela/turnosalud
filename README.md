# TurnoSalud - Gestor de turnos médicos

Aplicación web full stack para reservar turnos médicos online. Proyecto del **Módulo Full Stack I** (Programación II y Modelado y Arquitectura de Software) de la Tecnicatura en Desarrollo de Software, ISPC, 2026.

## Qué problema resuelve

Pedir un turno médico suele requerir llamadas y esperas, y es fácil que se superpongan horarios. TurnoSalud permite que el paciente elija profesional, fecha y horario desde la web, viendo **solo los horarios libres**, y que la administración controle los turnos, las métricas y los roles de los usuarios.

## Funcionalidades

**Para todos**
- Página principal, listado de profesionales y página "Quiénes somos".
- Registro e inicio de sesión con email y contraseña (los datos se validan contra la base).

**Usuario (rol `user`)**
- Reservar turnos: elige profesional y fecha, y el sistema ofrece los horarios libres.
- Ver sus turnos y el estado de cada uno (pendiente, confirmado o cancelado).
- Reprogramar un turno (elige otra fecha y un horario libre; el turno vuelve a quedar pendiente) o cancelarlo.

**Administrador (rol `admin`)**
- Panel con métricas (turnos totales, pendientes, confirmados y pacientes).
- Ver todos los turnos y confirmarlos o cancelarlos.
- Asignar el rol (Admin o User) a cada usuario.

**Reglas de negocio de los turnos**
- Cada turno dura exactamente 1 hora (la hora de fin se calcula automáticamente).
- Debe estar dentro del horario de atención del profesional.
- No puede reservarse un horario ocupado. Un turno cancelado libera el horario.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Frontend | Angular 21 (SPA), TypeScript, formularios reactivos, signals, Bootstrap 5 |
| Backend | Python, Django 5.2 y Django REST Framework (vistas `APIView`) |
| Base de datos | PostgreSQL 17 |
| Control de versiones | Git con Git Flow y commits atómicos con prefijos |

## Estructura del repositorio

```
turnosalud/
├── maqueta/    Maqueta estática (HTML5, CSS3 y Bootstrap)
├── frontend/   Aplicación Angular
├── backend/    API REST con Django
│   ├── config/     Configuración del proyecto Django
│   ├── turnos/     App: modelos, serializers, vistas y rutas
│   └── database/   Script SQL de la base con datos iniciales
└── README.md
```

## Requisitos previos

- [Python](https://www.python.org/) 3.12 o superior
- [Node.js](https://nodejs.org/) 20 o superior y Angular CLI (`npm install -g @angular/cli`)
- [PostgreSQL](https://www.postgresql.org/) 17

## Instalación y ejecución

### 1. Base de datos

Crear una base vacía llamada `turnosalud_db` y cargar el script, que crea las tablas y los datos iniciales:

```bash
psql -U postgres -c "CREATE DATABASE turnosalud_db"
psql -U postgres -d turnosalud_db -f backend/database/turnosalud.sql
```

### 2. Backend (Django)

```bash
cd backend
python -m venv venv
source venv/Scripts/activate      # En Windows con Git Bash. En Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
```

Crear el archivo `backend/.env` copiando `backend/.env.example` y completando la contraseña de PostgreSQL. Ese archivo **no se sube al repositorio**.

```bash
python manage.py runserver
```

La API queda en `http://127.0.0.1:8000/api/v1/`.

> Alternativa sin el script: crear la base vacía, ejecutar `python manage.py migrate` y `python manage.py createsuperuser`. En ese caso la base empieza sin datos.

### 3. Frontend (Angular)

En otra terminal:

```bash
cd frontend
npm install
ng serve
```

Abrir `http://localhost:4200`.

### 4. Maqueta

Abrir `maqueta/index.html` en el navegador. No necesita instalación.

## Tests

```bash
cd backend
python manage.py test turnos
```

Cubren la reprogramación de turnos: horario libre, ocupado, fuera de horario, fecha pasada y cancelación.

## Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@turnosalud.com` | `admin1234` |
| Usuario | `emaporta@gmail.com` | `emaporta` |

Son cuentas de prueba creadas solo para este proyecto.

## API REST

Base: `http://127.0.0.1:8000/api/v1/`

| Método | Ruta | Descripción | Códigos |
|---|---|---|---|
| GET | `especialidades/` | Lista de especialidades | 200 |
| GET | `profesionales/` | Lista de profesionales | 200 |
| GET | `profesionales/<id>/disponibilidad/?fecha=AAAA-MM-DD` | Horarios libres del profesional | 200, 400, 404 |
| GET | `turnos/` | Lista de turnos (filtro opcional `?paciente_id=`) | 200 |
| POST | `turnos/` | Reservar un turno | 201, 400 |
| GET | `turnos/<id>/` | Detalle de un turno | 200, 404 |
| PATCH | `turnos/<id>/` | Modificar campos de un turno (estado, o fecha y hora al reprogramar) | 200, 400, 404 |
| DELETE | `turnos/<id>/` | Eliminar un turno | 204, 404 |
| POST | `registro/` | Crear una cuenta (rol `user`) | 201, 400 |
| POST | `login/` | Iniciar sesión | 200, 400, 401 |
| GET | `usuarios/` | Lista de usuarios | 200 |
| PATCH | `usuarios/<id>/` | Cambiar el rol de un usuario | 200, 400, 404 |

## Validaciones en los modelos y serializers

- **Profesional:** matrícula única y con formato válido (entre 4 y 8 números).
- **Turno:** duración de 1 hora, dentro del horario de atención del profesional y sin superposición con otro turno no cancelado. Al reprogramar se vuelven a validar las mismas reglas, sin contar el propio turno como ocupado.
- **Usuario (registro):** email único y contraseña de al menos 8 caracteres.

## Flujo de trabajo con Git

Se usa Git Flow: la rama `main` contiene solo versiones entregables, `develop` integra el trabajo y cada funcionalidad se desarrolla en una rama `feature/...`. Los commits son atómicos y usan prefijos (`feat`, `fix`, `refactor`, `docs`, `chore`).

## Autor

- **Giuliano Batistela** - [github.com/gbatistela](https://github.com/gbatistela)
