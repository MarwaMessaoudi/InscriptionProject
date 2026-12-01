import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cours } from './entities/cour.entity';
import { CoursController } from './cours.controller';
import { CoursService } from './cours.service';

@Module({
  imports: [TypeOrmModule.forFeature([Cours])],
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}
