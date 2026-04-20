import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class StudentResponseDto {
  @ApiProperty({
    description: 'Student Id',
  })
  @Expose()
  id: number;
  @ApiProperty({
    description: 'Student Name',
  })
  @Expose()
  name: string;
  @ApiProperty({
    description: 'Student Email',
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

  constructor(partial: Partial<StudentResponseDto>) {
    Object.assign(this, partial);
  }
}
