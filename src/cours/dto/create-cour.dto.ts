import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCoursDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'nestjs' })
  titre: string;
}
