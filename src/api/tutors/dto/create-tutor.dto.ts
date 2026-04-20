import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateTutorDto {
  @ApiProperty({
    description: 'Tutor Name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Tutor Email',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
