import { IsNotEmpty } from "class-validator";

export class CreateRoleDto {
    @IsNotEmpty({ message: 'Role is required' })
      name: string;
    
}
