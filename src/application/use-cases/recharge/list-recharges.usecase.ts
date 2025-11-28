import { Inject, Injectable} from '@nestjs/common';
import type { IRechargeRepository } from 'src/domain/repositories/recharge.repository.interface';
@Injectable()
export class ListRechargesUseCase {
  constructor(
    @Inject('IRechargeRepository') private readonly repo: IRechargeRepository,
  ) {}

  async execute() {
      return await this.repo.findAll();
  }
}
