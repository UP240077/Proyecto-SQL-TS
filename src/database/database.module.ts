import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createPool } from 'mysql2/promise';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'MYSQL_CONNECTION',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return createPool({
          host: configService.get<string>('DB_HOST'),
          port: Number(configService.get<string>('DB_PORT')),
          user: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
        });
      },
    },
  ],
  exports: ['MYSQL_CONNECTION'],
})
export class DatabaseModule {}