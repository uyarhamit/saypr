import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { bookingStatus } from '@/generated/prisma/enums';
import { IsEnum } from 'class-validator';
import { TutorResponseDto } from '@/api/tutors/dto/tutor-response.dto';
import { StudentInfoResponseDto } from '@/api/students/dto/student-info-response.dto';

export class BookingResponseDto {
  @ApiProperty({
    description: 'Booking Id',
  })
  @Expose()
  id: number;
  @ApiProperty({
    description: 'Student Id',
  })
  @Expose()
  studentId: number;
  @ApiProperty({
    description: 'Tutor Information',
    type: StudentInfoResponseDto,
  })
  student: StudentInfoResponseDto;
  @ApiProperty({
    description: 'Tutor Id',
  })
  @Expose()
  tutorId: number;
  @ApiProperty({
    description: 'Tutor Information',
    type: TutorResponseDto,
  })
  tutor: TutorResponseDto;
  @ApiProperty({
    description: 'Booking Start Date Time',
  })
  @Expose()
  startTime: Date;
  @ApiProperty({
    description: 'Booking End Date Time',
  })
  @Expose()
  endTime: Date;
  @ApiProperty({
    description: 'Duration in minutes',
  })
  @Expose()
  durationMinutes: number;
  @ApiProperty({
    description: 'Booking Status',
    enum: bookingStatus,
  })
  @IsEnum(bookingStatus)
  @Expose()
  status: bookingStatus;
  @ApiProperty({
    description: 'Urgent Booking',
  })
  @Expose()
  urgent: boolean;

  constructor(partial: Partial<BookingResponseDto>) {
    Object.assign(this, partial);
  }
}
