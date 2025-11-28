import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recharge } from 'src/domain/entities/recharge.entity';
import { IRechargeRepository } from 'src/domain/repositories/recharge.repository.interface';

@Injectable()
export class RechargeRepository implements IRechargeRepository {
  constructor(
    @InjectRepository(Recharge)
    private readonly repo: Repository<Recharge>,
  ) {}

  async createRecharge(data: Partial<Recharge>): Promise<Recharge> {
    const recharge = this.repo.create(data);
    return await this.repo.save(recharge);
  }

  async findAll(): Promise<Recharge[]> {
    return await this.repo.find();
  }
}
