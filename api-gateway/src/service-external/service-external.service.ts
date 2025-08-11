import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ServiceExternalService {
  /*
  Usando axios para comunicarse con servicios externos, tambien se puede usar
  para comunicarse con otros microservicios, pero en este caso se usará para "services-external"
  ya que la mayoria ofrece comunicación a través de HTTP.
  */
  async findAllUsersExternal() {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    return response.data;
  }
}
