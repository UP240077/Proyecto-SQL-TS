import { Inject, Injectable } from '@nestjs/common';
import type { Pool, ResultSetHeader } from 'mysql2/promise';

@Injectable()
export class PeliculasService {
    constructor(
    @Inject('MYSQL_CONNECTION')
    private readonly db: Pool,
) {}

    async obtenerPeliculas() {
    const [resultados] = await this.db.query(
      'SELECT * FROM peliculas',
    );

    return resultados;
    }

    async obtenerPeliculaPorId(id: number) {
    const [resultados] = await this.db.query(
      'SELECT * FROM peliculas WHERE id = ?',
    [id],
    );

    return resultados;
}

    async crearPelicula(
    titulo: string,
    genero: string,
    anio: number,
    duracion: number,
    directorId: number,
    ) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    `INSERT INTO peliculas
    (titulo, genero, anio, duracion, director_id)
    VALUES (?, ?, ?, ?, ?)`,
    [titulo, genero, anio, duracion, directorId],
    );

    return {
    mensaje: 'Película agregada correctamente',
    id: resultado.insertId,
    titulo,
    genero,
    anio,
    duracion,
    director_id: directorId,
    };
}

    async actualizarPelicula(
    id: number,
    titulo: string,
    genero: string,
    anio: number,
    duracion: number,
    directorId: number,
    ) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    `UPDATE peliculas
    SET titulo = ?, genero = ?, anio = ?, duracion = ?, director_id = ?
    WHERE id = ?`,
    [titulo, genero, anio, duracion, directorId, id],
    );

    return {
    mensaje: 'Película actualizada correctamente',
    filasModificadas: resultado.affectedRows,
    };
}

async eliminarPelicula(id: number) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    'DELETE FROM peliculas WHERE id = ?',
    [id],
    );

    return {
    mensaje: 'Película eliminada correctamente',
    filasEliminadas: resultado.affectedRows,
    };
}

    async obtenerVistaPeliculas() {
    const [resultados] = await this.db.query(
      'SELECT * FROM vista_peliculas',
    );

    return resultados;
    }
}