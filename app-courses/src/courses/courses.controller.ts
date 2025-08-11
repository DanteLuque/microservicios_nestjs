import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { Course } from './entities/course.entity';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @MessagePattern({ cmd: 'CREATE_COURSE' })
  create(@Body() createCourseDto: CreateCourseDto): Promise<Course> {
    return this.coursesService.create(createCourseDto);
  }

  @MessagePattern({ cmd: 'GET_ALL_COURSES' })
  findAll(): Promise<Course[]> {
    return this.coursesService.findAll();
  }

  @MessagePattern({ cmd: 'UPDATE_COURSE' })
  update(@Payload() updateCourseDto: UpdateCourseDto) {
    return this.coursesService.update(updateCourseDto.id, updateCourseDto);
  } 
}