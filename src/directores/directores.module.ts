import { Module } from '@nestjs/common';
import { DirectoresController } from './directores.controller';
import { DirectoresService } from './directores.service';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule],
  controllers: [DirectoresController],
  providers: [DirectoresService],
})
export class DirectoresModule {}