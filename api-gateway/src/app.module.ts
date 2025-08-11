import { Module } from '@nestjs/common';
import { CoursesModule } from './courses/courses.module';
import { ConfigModule } from '@nestjs/config';
import { ServiceExternalModule } from './service-external/service-external.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }), // Cargando variables de entorno
    CoursesModule, 
    ServiceExternalModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
