import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from './infrastructure/database/database.module';
import { JwtConfigModule } from './infrastructure/config/jwt-config.module';

import { RechargeModule } from './infrastructure/modules/recharge.module';
import { AuthModule } from './infrastructure/modules/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    JwtConfigModule,
    RechargeModule,
    AuthModule,
  ],
})
export class AppModule {}
