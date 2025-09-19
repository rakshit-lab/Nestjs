import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { UserService } from "./user.service";
import { Users } from "./user.entity";
import { CreateUserDto } from "src/user/dto/create-user.dto";

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async getAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('name') name?: string,
    @Query('email') email?: string,
    @Query('sortBy') sortBy?: keyof Users,
    @Query('sortOrder') sortOrder?: 'ASC' | 'DESC',
  ) {
    const pageNumber = parseInt(page);
    const limitNumber = parseInt(limit);
    return this.userService.getUserList(pageNumber, limitNumber, {
      name,email
    },  { sortBy, sortOrder });
  }

  @Get(':id')
  async getOne(@Param('id', ParseIntPipe) id: number){
    const user = await this.userService.getUserById(id);
    if (!user) {
      throw new NotFoundException(`User not found`);
    }
    return user;
  }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  } 
}