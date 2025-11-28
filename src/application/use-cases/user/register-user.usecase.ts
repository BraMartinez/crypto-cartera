import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import type { IUserRepository } from 'src/domain/repositories/user.repository.interface';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from 'src/infrastructure/dto/register.dto';

@Injectable()
export class RegisterUserUseCase {
    constructor(
        @Inject('IUserRepository') private readonly userRepo: IUserRepository,

    ) { }

    async execute(registerDto: RegisterDto) {
        try {
            const { password, ...userDto } = registerDto;
            const user = await this.userRepo.registerUser({
                ...userDto,
                password: bcrypt.hashSync(password, 10)
            })

            return {
                status: 'success',
                user
            };
        } catch (error) {
            throw new BadRequestException(`El usuario ${registerDto.username} ya existe en nuestra base de datos, debe elegir otro.`)
        }
    }
}
