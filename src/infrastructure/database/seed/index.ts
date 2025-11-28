import { DataSource } from 'typeorm';
import { seedUsers } from './users.seed';
import { typeormConfig } from '../orm.config';
const SeedDataSource = new DataSource(typeormConfig);

async function runSeed() {
  try {
    const ds = await SeedDataSource.initialize();
    await seedUsers(ds);

    await ds.destroy();
  } catch (error) {
    console.error('Error al ejecutat el seed:', error);
  }
}

runSeed();
