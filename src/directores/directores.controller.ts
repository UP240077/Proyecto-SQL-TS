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
import { DirectoresService } from './directores.service';

@Controller('directores')
export class DirectoresController {
    constructor(
    private readonly directoresService: DirectoresService,
    ) {}

    @Get()
    obtenerDirectores() {
    return this.directoresService.obtenerDirectores();
    }

    @Get(':id')
    obtenerDirectorPorId(
    @Param('id', ParseIntPipe) id: number,) {
    return this.directoresService.obtenerDirectorPorId(id);
}

    @Post()
    crearDirector(@Body('nombre') nombre: string,
                  @Body('nacionalidad') nacionalidad: string,
    ) {
    return this.directoresService.crearDirector(
        nombre,
        nacionalidad,
    );
}

    @Patch(':id')
    actualizarDirector(
    @Param('id', ParseIntPipe) id: number,
    @Body('nombre') nombre: string,
    @Body('nacionalidad') nacionalidad: string,
    ) {
    return this.directoresService.actualizarDirector(
    id,
    nombre,
    nacionalidad,
    );
}

    @Delete(':id')
    eliminarDirector(@Param('id', ParseIntPipe) id: number,) {
    return this.directoresService.eliminarDirector(id);
}
}