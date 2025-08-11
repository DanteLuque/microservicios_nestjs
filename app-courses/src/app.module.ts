import { Module } from '@nestjs/common';
import { CoursesModule } from './courses/courses.module';
import { ConfigModule } from '@nestjs/config'; // dependencia para manejar variables de entorno
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }), // Cargando variables de entorno
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true, // Solo para desarrollo, no usar en producción
    }),
    CoursesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
