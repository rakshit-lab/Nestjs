import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {

  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>
  ) { }


  async createRoles(createRoleDto : CreateRoleDto) {
    try {
    const roleUser = this.roleRepository.create(createRoleDto);
    return await this.roleRepository.save(roleUser); 
      
    } catch (error) {
       console.error('Error creating user with roles:', error);

    // Rethrow known exceptions
    if (error instanceof BadRequestException) {
      throw error;
    }

    // Handle any unknown errors
    throw new InternalServerErrorException('Failed to create role');
    }
    
}

  findAll() {
    return `This action returns all roles`;
  }

  findOne(id: number) {
    return `This action returns a #${id} role`;
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return `This action updates a #${id} role`;
  }

  remove(id: number) {
    return `This action removes a #${id} role`;
  }
}
