import { Posts } from 'src/posts/entities/post.entity';
import { Role } from 'src/roles/entities/role.entity';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, JoinTable, ManyToMany } from 'typeorm';

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  bio: string;

  @OneToMany(() => Posts, (post) => post.user)
  posts: Posts[];

  @ManyToMany(() => Role, (role) => role.users, { cascade: true })
  @JoinTable()  
  roles: Role[];
}