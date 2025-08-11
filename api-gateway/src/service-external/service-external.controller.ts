import { Controller, Get } from '@nestjs/common';
import { ServiceExternalService } from './service-external.service';

@Controller('service-external')
export class ServiceExternalController {
    constructor(private readonly serviceExternalService: ServiceExternalService) {}

    @Get('users')
    findAllUsersExternal() {
        return this.serviceExternalService.findAllUsersExternal();
    }

}
