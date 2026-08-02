# 🎬 Proyecto-SQL-TS

API REST para gestionar un catálogo de **directores** y **películas**, desarrollada como proyecto final de la materia **Bases de Datos Avanzadas**.

Construida con **NestJS** y **TypeScript**, conectada a **MySQL** mediante **mysql2** (sin ORM), utilizando consultas SQL puras.

---

## 📋 Requisitos

| Herramienta | Versión mínima |
|-------------|---------------|
| [Node.js](https://nodejs.org/) | 18.x |
| [MySQL](https://www.mysql.com/) | 8.x |
| npm | 9.x (incluido con Node.js) |

---

## ⚙️ Variables de entorno

Copia el archivo de ejemplo y completa los valores:

```bash
cp .env.example .env
```

| Variable      | Descripción                          | Ejemplo        |
|---------------|--------------------------------------|----------------|
| `DB_HOST`     | Host del servidor MySQL              | `localhost`    |
| `DB_PORT`     | Puerto de MySQL                      | `3306`         |
| `DB_USER`     | Usuario de MySQL                     | `root`         |
| `DB_PASSWORD` | Contraseña de MySQL                  | `root`         |
| `DB_NAME`     | Nombre de la base de datos           | `peliculas_db` |
| `PORT`        | Puerto del servidor NestJS (opcional)| `3000`         |

---

## 🗄️ Configuración de la base de datos

Antes de iniciar el servidor, crea el esquema y carga los datos de ejemplo:


> Para más detalles sobre el modelo relacional, consulta [`database/README.md`](database/README.md).


## 🚀 Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo (con hot-reload)
npm run start:dev
```

---


## 📡 Endpoints

La API se ejecuta por defecto en `http://localhost:3000`.

### Directores — `/directores`

| Método   | Ruta              | Descripción                    | Body (JSON)                              |
|----------|-------------------|--------------------------------|------------------------------------------|
| `GET`    | `/directores`     | Obtener todos los directores   | —                                        |
| `GET`    | `/directores/:id` | Obtener un director por ID     | —                                        |
| `POST`   | `/directores`     | Crear un nuevo director        | `{ "nombre", "nacionalidad" }`           |
| `PATCH`  | `/directores/:id` | Actualizar un director         | `{ "nombre", "nacionalidad" }`           |
| `DELETE` | `/directores/:id` | Eliminar un director           | —                                        |

### Películas — `/peliculas`

| Método   | Ruta               | Descripción                             | Body (JSON)                                                  |
|----------|--------------------|-----------------------------------------|--------------------------------------------------------------|
| `GET`    | `/peliculas`       | Obtener todas las películas             | —                                                            |
| `GET`    | `/peliculas/vista` | Obtener películas con nombre de director (vista SQL) | —                                              |
| `GET`    | `/peliculas/:id`   | Obtener una película por ID             | —                                                            |
| `POST`   | `/peliculas`       | Crear una nueva película                | `{ "titulo", "genero", "anio", "duracion", "director_id" }`  |
| `PATCH`  | `/peliculas/:id`   | Actualizar una película                 | `{ "titulo", "genero", "anio", "duracion", "director_id" }`  |
| `DELETE` | `/peliculas/:id`   | Eliminar una película                   | —                                                            |

### Ejemplo de petición

```bash
# Crear un director
curl -X POST http://localhost:3000/directores \
  -H "Content-Type: application/json" \
  -d '{"nombre": "Steven Spielberg", "nacionalidad": "Estadounidense"}'

# Crear una película
curl -X POST http://localhost:3000/peliculas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Jurassic Park", "genero": "Aventura", "anio": 1993, "duracion": 127, "director_id": 1}'

# Consultar la vista (películas + director)
curl http://localhost:3000/peliculas/vista
```

---

## 📦 Librerías principales

### Producción

| Paquete                     | Descripción                                |
|-----------------------------|--------------------------------------------|
| `@nestjs/common`            | Decoradores y utilidades de NestJS         |
| `@nestjs/core`              | Núcleo del framework NestJS                |
| `@nestjs/config`            | Manejo de variables de entorno con `.env`  |
| `@nestjs/platform-express`  | Adaptador HTTP basado en Express           |
| `mysql2`                    | Driver MySQL con soporte para Promises     |
| `rxjs`                      | Programación reactiva (dependencia de Nest)|
| `reflect-metadata`          | Soporte de decoradores en TypeScript       |

### Desarrollo

| Paquete              | Descripción                                  |
|----------------------|----------------------------------------------|
| `typescript`         | Compilador de TypeScript                     |
| `jest`               | Framework de pruebas unitarias               |
| `ts-jest`            | Transformador TypeScript para Jest           |
| `supertest`          | Pruebas HTTP para endpoints                  |
| `eslint` + `prettier`| Linting y formateo de código                |
| `@nestjs/cli`        | CLI de NestJS para generar y compilar        |
| `@nestjs/testing`    | Utilidades de testing de NestJS              |

---

## 📄 Licencia

Proyecto académico.
