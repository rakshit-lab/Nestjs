import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from 'src/user/user.entity';
import { Repository } from 'typeorm';
import { Posts } from './entities/post.entity';

@Injectable()
export class PostsService {

   constructor(
          @InjectRepository(Posts)
          private postRepository: Repository<Posts>,
          @InjectRepository(Users)
          private userRepository: Repository<Users>,
      ) { }


 async create(createPostDto: CreatePostDto) {
  const { userId, ...postData } = createPostDto;
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new Error('User not found');
    }

     const post = this.postRepository.create({
      ...postData,
      user
    });

    return await this.postRepository.save(post);
  }

  findAll() {
    return `This action returns all posts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} post`;
  }

  update(id: number, updatePostDto: UpdatePostDto) {
    return `This action updates a #${id} post`;
  }

  remove(id: number) {
    return `This action removes a #${id} post`;
  }
}
