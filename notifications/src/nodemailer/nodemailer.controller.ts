import { Controller,Post, Body} from '@nestjs/common';
import { NodemailerService } from './nodemailer.service';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller('nodemailer')
export class NodemailerController {
  constructor(private readonly nodemailerService: NodemailerService) {}

    @EventPattern({ cmd: 'send_email' })
    async sendEmail(@Payload() body) {
      await this.nodemailerService.sendEmail(body);
  }
}
