import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from 'src/domain/models/roles.enum';

export class RegisterDto {

  @IsString()
  @MinLength(5)
  username: string;

  @IsString()
  @MinLength(5)
  password: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
