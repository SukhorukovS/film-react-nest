import { Entity, Column, OneToMany, PrimaryColumn } from 'typeorm';

import { Schedule } from './schedule.orm.entity';

@Entity()
export class Film {
  @PrimaryColumn('uuid')
  id: string;

  @Column('float')
  rating: number;

  @Column()
  director: string;

  @Column('text', { array: true })
  tags: string[];

  @Column()
  image: string;

  @Column()
  cover: string;

  @Column()
  title: string;

  @Column()
  about: string;

  @Column()
  description: string;

  @OneToMany(() => Schedule, (schedule) => schedule.film)
  schedule: Schedule[];
}
