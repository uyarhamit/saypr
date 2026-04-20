import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class TutorInfoResponseDto {
  @ApiProperty({
    description: 'Tutor Id',
  })
  @Expose()
  id: number;
  @ApiProperty({
    description: 'Tutor name',
  })
  @Expose()
  name: string;
  @ApiProperty({
    description: 'Tutor email',
  })
  @Expose()
  email: string;
}
