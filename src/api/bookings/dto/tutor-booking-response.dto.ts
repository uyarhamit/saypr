import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class TutorBookingResponseDto {
  @ApiProperty({
    description: 'Tutor booking start time',
  })
  @Expose()
  startTime: string;

  @ApiProperty({
    description: 'Tutor booking end time',
  })
  @Expose()
  endTime: string;

  @ApiProperty({
    description: 'Tutor booking availability',
  })
  @Expose()
  availability: boolean;

  constructor(partial: Partial<TutorBookingResponseDto>) {
    Object.assign(this, partial);
  }
}
