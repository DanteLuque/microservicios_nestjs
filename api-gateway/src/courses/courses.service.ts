import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ClientProxy, ClientProxyFactory, Transport } from '@nestjs/microservices';
import { coursesMessagePattern, notificationsMessagePattern } from '../../constants';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService implements OnApplicationBootstrap{
  private client: ClientProxy;
  private logger = new Logger('CoursesService');

  async onApplicationBootstrap() {
    this.client = ClientProxyFactory.create({
      transport: Transport.REDIS,
      options: {
        host: process.env.HOST_MS_COURSE,
        port: Number(process.env.PORT_MS_COURSE),
       },
    });

    await this.client.connect();
    this.logger.log('ms-Courses connected');
  }

  findAll() {
    return this.client.send({ cmd: coursesMessagePattern.GET_ALL_COURSES }, {});
  }

  create(data: CreateCourseDto){
    return this.client.send({ cmd: coursesMessagePattern.CREATE_COURSE }, data);
  }

  update(id: string, body: UpdateCourseDto){
    const response = this.client.send({ cmd: coursesMessagePattern.UPDATE_COURSE }, {id, ...body});
    if (response) this.client.emit({ cmd: notificationsMessagePattern.SEND_EMAIL}, `El registro ${[id]} fue actualizado correctamente`);
    return response;
  }
}
