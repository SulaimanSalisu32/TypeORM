import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Post } from './Post';
import { profile } from './profile';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id!: number;

  @Column()
  username!: string;

  @Column()
  password!: string;

  @Column()
  createdAt!: Date;

  @Column({ nullable: true })
  authStrategy!: string;

  @OneToOne(() => profile)
  @JoinColumn()
  profile!: profile;

  @OneToMany(() => Post, (post) => post.user)
  post!: Post[];
}
