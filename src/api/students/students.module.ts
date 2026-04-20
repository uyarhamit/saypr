import { Module } from '@nestjs/common';
import { StudentsService } from './students.service';
import { StudentsController } from './students.controller';
import { StudentsEntity } from './entities/students.entity';

@Module({
  controllers: [StudentsController],
  providers: [StudentsService, StudentsEntity],
})
export class StudentsModule {}
