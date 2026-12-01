import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { Etudiant } from './entities/etudiant.entity';

@Injectable()
export class EtudiantService {
  constructor(@InjectRepository(Etudiant) private repo: Repository<Etudiant>) {}

  async create(dto: CreateEtudiantDto) {
    if (await this.repo.existsBy({ email: dto.email })) {
      throw new ConflictException('Email déjà utilisé');
    }
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const etudiant = await this.repo.findOne({
      where: { id },
      relations: { inscriptions: { cours: true } },
    });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto) {
    if (dto.email && (await this.repo.existsBy({ email: dto.email, id: Not(id) }))) {
      throw new ConflictException('Email déjà utilisé');
    }
    const etudiant = await this.repo.preload({ id, ...dto });
    if (!etudiant) throw new NotFoundException('Étudiant introuvable');
    return this.repo.save(etudiant);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Étudiant introuvable');
  }
}
