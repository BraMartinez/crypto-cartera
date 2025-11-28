import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { AuthController } from '../controllers/auth.controller';
import { User } from '../../domain/entities/user.entity';

import { UserRepository } from '../repositories/user.repository';
import { JwtStrategy } from '../auth/strategies/jwt.strategy';
import { RegisterUserUseCase } from 'src/application/use-cases/user/register-user.usecase';
import { LoginUseCase } from 'src/application/use-cases/user/login.usescase';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),

    PassportModule.register({ defaultStrategy: 'jwt' }),

    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '2h' },
      }),
    }),
  ],

  controllers: [AuthController],

  providers: [
    LoginUseCase,
    RegisterUserUseCase,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    UserRepository,
    JwtStrategy,
  ],

  exports: [
    'IUserRepository'
  ],
})
export class AuthModule { }
