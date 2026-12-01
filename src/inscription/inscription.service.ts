import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from '../cours/entities/cour.entity';
import { Etudiant } from '../etudiant/entities/etudiant.entity';
import { CreateInscriptionDto } from './dto/create-inscription.dto';
import { UpdateInscriptionDto } from './dto/update-inscription.dto';
import { Inscription } from './entities/inscription.entity';

@Injectable()
export class InscriptionService {
  constructor(@InjectRepository(Inscription) private repo: Repository<Inscription>) {}

  private readonly relations = { etudiant: true, cours: true };

  // checks that both exist and that the pair is not already taken
  private async check(etudiantId: number, coursId: number, ignoreId?: number) {
    const manager = this.repo.manager;
    if (!(await manager.existsBy(Etudiant, { id: etudiantId }))) {
      throw new NotFoundException('Étudiant introuvable');
    }
    if (!(await manager.existsBy(Cours, { id: coursId }))) {
      throw new NotFoundException('Cours introuvable');
    }
    const existing = await this.repo.findOneBy({
      etudiant: { id: etudiantId },
      cours: { id: coursId },
    });
    if (existing && existing.id !== ignoreId) {
      throw new ConflictException('Étudiant déjà inscrit à ce cours');
    }
  }

  async create({ etudiantId, coursId }: CreateInscriptionDto) {
    await this.check(etudiantId, coursId);
    const saved = await this.repo.save({
      etudiant: { id: etudiantId },
      cours: { id: coursId },
    });
    return this.findOne(saved.id);
  }

  findAll() {
    return this.repo.find({ relations: this.relations });
  }

  async findOne(id: number) {
    const inscription = await this.repo.findOne({ where: { id }, relations: this.relations });
    if (!inscription) throw new NotFoundException('Inscription introuvable');
    return inscription;
  }

  async update(id: number, dto: UpdateInscriptionDto) {
    const current = await this.findOne(id);
    const etudiantId = dto.etudiantId ?? current.etudiant.id;
    const coursId = dto.coursId ?? current.cours.id;
    await this.check(etudiantId, coursId, id);
    await this.repo.save({
      id,
      etudiant: { id: etudiantId },
      cours: { id: coursId },
    });
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Inscription introuvable');
  }
}
