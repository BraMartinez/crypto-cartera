import { Recharge } from '../entities/recharge.entity';

export interface IRechargeRepository {

  createRecharge(data: Partial<Recharge>): Promise<Recharge>;

  findAll(): Promise<Recharge[]>;

}
