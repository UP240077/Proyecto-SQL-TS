import { Inject, Injectable } from '@nestjs/common';
import type { Pool, ResultSetHeader } from 'mysql2/promise';

@Injectable()
export class DirectoresService {
    constructor(
    @Inject('MYSQL_CONNECTION')
    private readonly db: Pool,
    ) {}

    async obtenerDirectores() {
    const [resultados] = await this.db.query(
      'SELECT * FROM directores',
    );

    return resultados;
    }

    async obtenerDirectorPorId(id: number) {
    const [resultados] = await this.db.query(
      'SELECT * FROM directores WHERE id = ?',
    [id],
    );

    return resultados;
    }

    async crearDirector(nombre: string, nacionalidad: string) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    'INSERT INTO directores (nombre, nacionalidad) VALUES (?, ?)',
    [nombre, nacionalidad],
    );

    return {
        mensaje: 'Director agregado correctamente',
        id: resultado.insertId,
        nombre,
        nacionalidad,
    };
}

    async actualizarDirector(
    id: number,
    nombre: string,
    nacionalidad: string,
    ) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    'UPDATE directores SET nombre = ?, nacionalidad = ? WHERE id = ?',
    [nombre, nacionalidad, id],
    );

    return {
    mensaje: 'Director actualizado correctamente',
    filasModificadas: resultado.affectedRows,
    };
    }

    async eliminarDirector(id: number) {
    const [resultado] = await this.db.query<ResultSetHeader>(
    'DELETE FROM directores WHERE id = ?',
    [id],
    );

    return {
        mensaje: 'Director eliminado correctamente',
        filasEliminadas: resultado.affectedRows,
    };
    }
}