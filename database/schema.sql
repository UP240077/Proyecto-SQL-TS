-- ============================================================
-- Proyecto-SQL-TS  ·  Esquema de base de datos
-- Motor: MySQL 8.x
-- Ejecutar ANTES que seed.sql
-- ============================================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS peliculas_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE peliculas_db;

-- ============================================================
-- Tabla: directores
-- ============================================================
CREATE TABLE IF NOT EXISTS directores (
  id            INT           NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(150)  NOT NULL,
  nacionalidad  VARCHAR(100)  NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Tabla: peliculas
-- ============================================================
CREATE TABLE IF NOT EXISTS peliculas (
  id           INT           NOT NULL AUTO_INCREMENT,
  titulo       VARCHAR(200)  NOT NULL,
  genero       VARCHAR(100)  NOT NULL,
  anio         INT           NOT NULL,
  duracion     INT           NOT NULL,
  director_id  INT           NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_peliculas_director
    FOREIGN KEY (director_id) REFERENCES directores (id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Vista: vista_peliculas
-- Muestra cada película junto con el nombre de su director.
-- ============================================================
CREATE OR REPLACE VIEW vista_peliculas AS
SELECT
  p.id,
  p.titulo,
  p.genero,
  p.anio,
  p.duracion,
  p.director_id,
  d.nombre AS director
FROM peliculas p
INNER JOIN directores d ON p.director_id = d.id;
