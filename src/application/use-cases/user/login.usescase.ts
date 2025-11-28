import {Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { IUserRepository } from 'src/domain/repositories/user.repository.interface';
import { JwtPayload } from 'src/infrastructure/auth/interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LoginUseCase {
    constructor(
        @Inject('IUserRepository') private readonly userRepo: IUserRepository,
            private readonly jwt: JwtService,

    ) { }

    async execute(username: string, password: string) {


        const user = await this.userRepo.findByUserName(username);

        if (!user) throw new UnauthorizedException('Las credenciales son invalidas (username)');


        if (!bcrypt.compareSync(password, user.password)) throw new UnauthorizedException('Las credenciales son invalidas (password)');

        return {
            access_token: this.jwtToken({ id: user.id })
        }
    }

    private jwtToken(payload: JwtPayload) {
        const token = this.jwt.sign(payload)
        return token;
    }
}
