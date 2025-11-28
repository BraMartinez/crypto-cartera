
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { META_ROLES } from '../decorators/roles.decorator';
import { User } from 'src/domain/entities/user.entity';

@Injectable()
export class RolesGuard {
  constructor(
    private readonly reflector: Reflector
  ) {}

  canActivate(context): boolean {
    const roles = this.reflector.get(META_ROLES, context.getHandler());

    const request = context.switchToHttp().getRequest();
    const user = request.user as User;

    for(const role of roles){
      if(role === user.role) return true;
    }
    
    
    throw new UnauthorizedException(`Solo usuarios con el rol de [${roles}] pueden hacer esta acción`)
  }
}
