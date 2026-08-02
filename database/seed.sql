-- ============================================================
-- Proyecto-SQL-TS  ·  Datos de ejemplo (seed)
-- Motor: MySQL 8.x
-- Ejecutar DESPUÉS de schema.sql
-- ============================================================

USE peliculas_db;

-- ============================================================
-- Directores (5 registros)
-- ============================================================
INSERT INTO directores (nombre, nacionalidad) VALUES
  ('Christopher Nolan',     'Británica'),
  ('Guillermo del Toro',    'Mexicana'),
  ('Quentin Tarantino',     'Estadounidense'),
  ('Denis Villeneuve',      'Canadiense'),
  ('Bong Joon-ho',          'Surcoreana');

-- ============================================================
-- Películas (10 registros)
-- ============================================================
INSERT INTO peliculas (titulo, genero, anio, duracion, director_id) VALUES
  ('Inception',                'Ciencia Ficción',  2010, 148, 1),
  ('Interstellar',             'Ciencia Ficción',  2014, 169, 1),
  ('The Dark Knight',          'Acción',           2008, 152, 1),
  ('El Laberinto del Fauno',   'Fantasía',         2006, 118, 2),
  ('La Forma del Agua',        'Fantasía',         2017, 123, 2),
  ('Pulp Fiction',             'Crimen',           1994, 154, 3),
  ('Kill Bill: Vol. 1',        'Acción',           2003, 111, 3),
  ('Dune',                     'Ciencia Ficción',  2021, 155, 4),
  ('Blade Runner 2049',        'Ciencia Ficción',  2017, 164, 4),
  ('Parasite',                 'Thriller',         2019, 132, 5);
