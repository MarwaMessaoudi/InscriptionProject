import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class CreateInscriptionDto {
  @IsInt()
  @IsPositive()
  @ApiProperty({ example: 1 })
  etudiantId: number;

  @IsInt()
  @IsPositive()
  @ApiProperty({ example: 1 })
  coursId: number;
}
