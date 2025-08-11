import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { Course } from './entities/course.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
  ) {}

  create(createCourseDto: CreateCourseDto): Promise<Course> {
    return this.courseRepository.save(createCourseDto);
  }

  findAll(): Promise<Course[]> {
    return this.courseRepository.find({});
  }

  update(id: string, updateCourseDto: UpdateCourseDto) {
    const course = this.courseRepository.findOneBy({ id });

    if (!course) throw new Error('Course not found');

    return this.courseRepository.update(id, updateCourseDto);
  }
}
