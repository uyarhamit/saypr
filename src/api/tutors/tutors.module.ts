import { Module } from '@nestjs/common';
import { TutorsService } from './tutors.service';
import { TutorsController } from './tutors.controller';
import { TutorsEntity } from './entities/tutors.entity';

@Module({
  controllers: [TutorsController],
  providers: [TutorsService, TutorsEntity],
})
export class TutorsModule {}
