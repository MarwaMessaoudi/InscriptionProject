import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Inscription } from '../../inscription/entities/inscription.entity';

@Entity()
export class Etudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column({ unique: true })
  email: string;

  @OneToMany(() => Inscription, (inscription) => inscription.etudiant)
  inscriptions: Inscription[];
}
