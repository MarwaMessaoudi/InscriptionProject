import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Inscription } from '../../inscription/entities/inscription.entity';

@Entity()
export class Cours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  titre: string;

  @OneToMany(() => Inscription, (inscription) => inscription.cours)
  inscriptions: Inscription[];
}
