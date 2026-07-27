import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { PeliculasService } from './peliculas.service';

@Controller('peliculas')
export class PeliculasController {
    constructor(
    private readonly peliculasService: PeliculasService,
) {}

    @Get()
    obtenerPeliculas() {
    return this.peliculasService.obtenerPeliculas();
    }

    @Get('vista')
    obtenerVistaPeliculas() {
    return this.peliculasService.obtenerVistaPeliculas();
    }

    @Get(':id')
    obtenerPeliculaPorId(
    @Param('id', ParseIntPipe) id: number,
) {
    return this.peliculasService.obtenerPeliculaPorId(id);
    }

    @Post()
    crearPelicula(
    @Body('titulo') titulo: string,
    @Body('genero') genero: string,
    @Body('anio', ParseIntPipe) anio: number,
    @Body('duracion', ParseIntPipe) duracion: number,
    @Body('director_id', ParseIntPipe) directorId: number,
    ) {
    return this.peliculasService.crearPelicula(
    titulo,
    genero,
    anio,
    duracion,
    directorId,
    );
}

    @Patch(':id')
    actualizarPelicula(
    @Param('id', ParseIntPipe) id: number,
    @Body('titulo') titulo: string,
    @Body('genero') genero: string,
    @Body('anio', ParseIntPipe) anio: number,
    @Body('duracion', ParseIntPipe) duracion: number,
    @Body('director_id', ParseIntPipe) directorId: number,
) {
    return this.peliculasService.actualizarPelicula(
    id,
    titulo,
    genero,
    anio,
    duracion,
    directorId,
    );
}

    @Delete(':id')
    eliminarPelicula(
    @Param('id', ParseIntPipe) id: number,
    ) {
    return this.peliculasService.eliminarPelicula(id);
    }
}