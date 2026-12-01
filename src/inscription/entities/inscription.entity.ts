import { CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Cours } from '../../cours/entities/cour.entity';
import { Etudiant } from '../../etudiant/entities/etudiant.entity';

@Entity()
@Unique(['etudiant', 'cours'])
export class Inscription {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  date: Date;

  @ManyToOne(() => Etudiant, (etudiant) => etudiant.inscriptions, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  etudiant: Etudiant;

  @ManyToOne(() => Cours, (cours) => cours.inscriptions, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  cours: Cours;
}
