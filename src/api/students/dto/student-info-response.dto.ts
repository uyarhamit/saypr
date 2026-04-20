import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class StudentInfoResponseDto {
  @ApiProperty({
    description: 'Student Id',
  })
  @Expose()
  id: number;
  @ApiProperty({
    description: 'Student name',
  })
  @Expose()
  name: string;
  @ApiProperty({
    description: 'Student email',
  })
  @Expose()
  email: string;
}
