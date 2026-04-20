import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { IsAfterDateDecorator } from '@/shared/decorators/is-after.decorator';
import { isDuration } from '@/shared/decorators/is-duration.decorator';

export class CreateBookingDto {
  @ApiProperty({
    description: 'Student Id',
  })
  @Type(() => Number)
  @IsNumber()
  studentId: number;

  @ApiProperty({
    description: 'Tutor Id',
  })
  @Type(() => Number)
  @IsNumber()
  tutorId: number;

  @ApiProperty({
    description: 'Booking Start Date Time',
    example: '2026-05-21 09:00',
  })
  @Type(() => Date)
  @IsDate()
  @IsAfterDateDecorator('now', {
    message: 'Start time must be greater than now',
  })
  startTime: Date;

  @ApiProperty({
    description: 'Booking End Date Time',
    example: '2026-05-21 10:00',
  })
  @Type(() => Date)
  @IsDate()
  @IsAfterDateDecorator('startTime', {
    message: 'End time must be greater than start time',
  })
  @isDuration('startTime', 60, {
    message: 'Duration must be exactly 60 minutes',
  })
  endTime: Date;

  durationMinutes?: number;
  urgent?: boolean;
}
