import { OmitType } from '@nestjs/swagger';
import { CreateTutorDto } from './create-tutor.dto';

export class UpdateTutorDto extends OmitType(CreateTutorDto, [
  'email',
] as const) {}
