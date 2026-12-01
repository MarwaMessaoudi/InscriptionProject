import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ example: 'John Doe' })
  nom: string;

  @IsEmail()
  @ApiProperty({ example: 'john.doe@example.com' })
  email: string;
}
