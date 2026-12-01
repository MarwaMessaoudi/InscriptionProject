import { PartialType } from '@nestjs/swagger';
import { CreateCoursDto } from './create-cour.dto';

export class UpdateCourDto extends PartialType(CreateCoursDto) {}
