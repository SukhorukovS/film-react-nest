import { Entity, PrimaryColumn, Column, ManyToOne } from 'typeorm';
import { Film } from './film.orm.entity';

@Entity()
export class Schedule {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  daytime: string;

  @Column()
  hall: number;

  @Column()
  rows: number;

  @Column()
  seats: number;

  @Column()
  price: number;

  @Column('text', { array: true })
  taken: string[];

  @ManyToOne(() => Film, (film) => film.schedule, { nullable: false })
  film: Film;
}
