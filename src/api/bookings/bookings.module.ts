import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { StudentsService } from '@/api/students/students.service';
import { BookingsEntity } from './entities/bookings.entity';
import { TutorsService } from '@/api/tutors/tutors.service';
import { DateUtilService } from '@/shared/utils/date-util.service';
import { StudentsEntity } from '../students/entities/students.entity';
import { TutorsEntity } from '../tutors/entities/tutors.entity';

@Module({
  controllers: [BookingsController],
  providers: [
    BookingsService,
    BookingsEntity,
    StudentsService,
    StudentsEntity,
    TutorsService,
    TutorsEntity,
    DateUtilService,
  ],
})
export class BookingsModule {}
