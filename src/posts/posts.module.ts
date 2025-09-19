import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Posts } from './entities/post.entity';
import { Users } from 'src/user/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Posts, Users])
  ],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
  