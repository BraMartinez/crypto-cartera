import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recharge } from '../../domain/entities/recharge.entity';
import { RechargeRepository } from '../repositories/recharge.repository';
import { CreateRechargeUseCase } from '../../application/use-cases/recharge/create-recharge.usecase';
import { ListRechargesUseCase } from '../../application/use-cases/recharge/list-recharges.usecase';
import { RechargeController } from '../controllers/recharge.controller';
import { AuthModule } from './auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Recharge]),
    AuthModule,
  ],
  controllers: [RechargeController],
  providers: [
    {
      provide: 'IRechargeRepository',
      useClass: RechargeRepository,
    },
    CreateRechargeUseCase,
    ListRechargesUseCase
  ],
  exports: [
    CreateRechargeUseCase,
    ListRechargesUseCase
  ]
})
export class RechargeModule {}
