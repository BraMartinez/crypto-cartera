import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/domain/models/roles.enum';

export const META_ROLES = 'roles'
export const Roles = (...args: Role[]) => SetMetadata(META_ROLES, args);
