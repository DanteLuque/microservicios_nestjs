import { Module } from '@nestjs/common';
import { ServiceExternalController } from './service-external.controller';
import { ServiceExternalService } from './service-external.service';

@Module({
  controllers: [ServiceExternalController],
  providers: [ServiceExternalService]
})
export class ServiceExternalModule {}
