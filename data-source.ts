// data-source.ts (root-level)
import { DataSource } from 'typeorm';
import { Users } from './src/user/user.entity';
import { Posts } from './src/posts/entities/post.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin',
  database: 'testdb',
  synchronize: false,
  entities: [Users,Posts],
  migrations: ['src/migrations/*.ts'],
});
