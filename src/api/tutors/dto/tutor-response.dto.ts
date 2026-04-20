import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class TutorResponseDto {
  @ApiProperty({
    description: 'Tutor Id',
  })
  @Expose()
  id: number;
  @ApiProperty({
    description: 'Tutor Name',
  })
  @Expose()
  name: string;
  @ApiProperty({
    description: 'Tutor Email',
  })
  @Expose()
  email: string;
  @ApiProperty({
    description: 'Created At',
  })
  @Expose()
  createdAt: Date;
  @ApiPropertyOptional({
    description: 'Updated At',
    required: false,
  })
  @Expose()
  updatedAt?: Date;

  constructor(partial: Partial<TutorResponseDto>) {
    Object.assign(this, partial);
  }
}
