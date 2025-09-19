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

    async getUserList(page = 1, limit = 10, filters?: { name?: string; email?: string; }, sort?: { sortBy?: keyof Users; sortOrder?: 'ASC' | 'DESC' }): Promise<{ data: Users[]; total: number; page: number; limit: number }> {

        const query = this.userRepository.createQueryBuilder('user');
        
        if (filters?.name) {
            query.andWhere('user.name ILIKE :name', { name: `%${filters.name}%` });
        }

        const allowedSortFields: (keyof Users)[] = ['id', 'name', 'email'];
        const sortBy = sort?.sortBy && allowedSortFields.includes(sort.sortBy) ? sort.sortBy : 'id';
        const sortOrder = sort?.sortOrder === 'DESC' ? 'DESC' : 'ASC';

        query.orderBy(`user.${sortBy}`, sortOrder);

        query.skip((page - 1) * limit).take(limit);

        const [data, total] = await query.getManyAndCount();

        return {
            data,
            total,
            page,
            limit
        };
    }

    async getUserById(id: number) {
        try {
            return await this.userRepository.findOne({
                where:{
                    id:id
                },
                relations: ['posts','roles']
            });
            
        } catch (error) {
            throw error; 
        }
    }

    async create(user: Partial<Users>) {
        try {
            const newUser = this.userRepository.create(user);
            return await this.userRepository.save(newUser);
        } catch (error) {
            throw error;
        }
    }

    async deleteUser(id: number) {
        return await this.userRepository.delete({ id });
    }

}
