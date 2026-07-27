import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DirectoresModule } from './directores/directores.module';
import { PeliculasModule } from './peliculas/peliculas.module';
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    DirectoresModule,
    PeliculasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}