import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from './user.entity';

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(Users)
        private userRepository: Repository<Users>
    ) { }

    async getUserList(page = 1, limit = 10): Promise<{ data: Users[]; total: number; page: number; limit: number }> {
        const [data, total] = await this.userRepository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            data,
            total,
            page,
            limit
        };
    }

    async getUserById(id: number) {
        return await this.userRepository.findOneBy({ id });
    }

    async create(user: Partial<Users>) {
        try {
            const newUser = this.userRepository.create(user);
            return await this.userRepository.save(newUser);
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async deleteUser(id: number) {
        return await this.userRepository.delete({ id });
    }

}
