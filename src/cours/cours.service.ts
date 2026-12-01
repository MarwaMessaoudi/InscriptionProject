import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { CreateCoursDto } from './dto/create-cour.dto';
import { UpdateCourDto } from './dto/update-cour.dto';
import { Cours } from './entities/cour.entity';

@Injectable()
export class CoursService {
  constructor(@InjectRepository(Cours) private repo: Repository<Cours>) {}

  async create(dto: CreateCoursDto) {
    if (await this.repo.existsBy({ titre: dto.titre })) {
      throw new ConflictException('Titre de cours déjà utilisé');
    }
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const cours = await this.repo.findOne({
      where: { id },
      relations: { inscriptions: { etudiant: true } },
    });
    if (!cours) throw new NotFoundException('Cours introuvable');
    return cours;
  }

  async update(id: number, dto: UpdateCourDto) {
    if (dto.titre && (await this.repo.existsBy({ titre: dto.titre, id: Not(id) }))) {
      throw new ConflictException('Titre de cours déjà utilisé');
    }
    const cours = await this.repo.preload({ id, ...dto });
    if (!cours) throw new NotFoundException('Cours introuvable');
    return this.repo.save(cours);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Cours introuvable');
  }
}
