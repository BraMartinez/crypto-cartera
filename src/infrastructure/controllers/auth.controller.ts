import { Controller, Post, Body } from '@nestjs/common';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { LoginUseCase } from 'src/application/use-cases/user/login.usescase';
import { RegisterUserUseCase } from 'src/application/use-cases/user/register-user.usecase';

@Controller('auth')
export class AuthController {
  constructor(
    private loginUseCase: LoginUseCase,
    private registerUserUseCase: RegisterUserUseCase,
  ) {}

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.loginUseCase.execute(loginDto.username, loginDto.password); 
  }

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.registerUserUseCase.execute(registerDto); 
  }
}
