import { User } from '../entities/user.entity';

export interface IUserRepository {
    registerUser(data: Partial<User>): Promise<User>;

    findById(id: number): Promise<User | null>;

    findByUserName(username: string): Promise<User | null>;

}
