import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../../domain/entities/user.entity';
import { Role } from '../../../domain/models/roles.enum';

export async function seedUsers(dataSource: DataSource) {
  const userRepo = dataSource.getRepository(User);

  const users = [
    {
      username: 'admin',
      password: await bcrypt.hash('admin123', 10),
      role: Role.ADMIN,
    },
    {
      username: 'readonly',
      password: await bcrypt.hash('read123', 10),
      role: Role.READ_ONLY,
    },
  ];

  for (const u of users) {
    const exists = await userRepo.findOne({ where: { username: u.username } });
    if (!exists) {
      await userRepo.save(u);
      console.log(`Seeded user ${u.username}`);
    }
  }
}
