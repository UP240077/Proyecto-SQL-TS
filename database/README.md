# 📂 Base de Datos — Proyecto-SQL-TS

Documentación del modelo relacional y scripts SQL del proyecto.

---

## Modelo Relacional

El esquema consta de **dos tablas** con una relación **uno a muchos (1:N)**:

| Entidad      | Descripción                          |
|-------------|--------------------------------------|
| `directores` | Catálogo de directores de cine       |
| `peliculas`  | Catálogo de películas                |

**Relación:** Un director puede tener muchas películas, pero cada película pertenece a un solo director.

```
directores  1 ──────< N  peliculas
```

### Diagrama Entidad-Relación

![alt text](image.png)
### Vista: `vista_peliculas`

Vista que combina los datos de `peliculas` con el `nombre` del director correspondiente mediante un `INNER JOIN`. Se utiliza en el endpoint `GET /peliculas/vista`.

Columnas devueltas: `id`, `titulo`, `genero`, `anio`, `duracion`, `director_id`, `director`.

---

## Scripts SQL

| Archivo       | Descripción                                                        |
|---------------|--------------------------------------------------------------------|
| `schema.sql`  | Crea la base de datos, tablas (`directores`, `peliculas`) y vista  |
| `seed.sql`    | Inserta datos de ejemplo (5 directores, 10 películas)              |

---

## Cómo ejecutar los scripts

> **Requisito:** Tener MySQL 8.x instalado y accesible desde la terminal.

### Opción 1 — Línea de comandos `mysql`

Ejecutar **en este orden**:

```bash
# 1. Crear esquema (base de datos, tablas y vista)
mysql -u root -p < database/schema.sql

# 2. Insertar datos de ejemplo
mysql -u root -p < database/seed.sql
```

### Opción 2 — MySQL Workbench u otro cliente gráfico

1. Abrir `schema.sql` y ejecutar todo el script.
2. Abrir `seed.sql` y ejecutar todo el script.

> ⚠️ **Importante:** Siempre ejecutar `schema.sql` primero para que existan las tablas antes de insertar datos con `seed.sql`.

---

## Notas

- El charset utilizado es `utf8mb4` para soportar caracteres especiales y emojis.
- La FK `director_id` tiene `ON DELETE CASCADE`: al eliminar un director se eliminan automáticamente sus películas asociadas.
- Los scripts usan `IF NOT EXISTS` / `OR REPLACE` para ser idempotentes (se pueden ejecutar múltiples veces sin error).
