import { BadRequestException, Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { FiatToCryptoRates } from 'src/domain/config/rates.config';
import { TransactionFees } from 'src/domain/config/fees.config';
import { CreateRechargeDto } from 'src/infrastructure/dto/create-recharge.dto';
import type { IRechargeRepository } from 'src/domain/repositories/recharge.repository.interface';
import type { IUserRepository } from 'src/domain/repositories/user.repository.interface';
@Injectable()
export class CreateRechargeUseCase {
  constructor(
    @Inject('IRechargeRepository') private readonly repo: IRechargeRepository,
    @Inject('IUserRepository') private readonly userRepo: IUserRepository

  ) { }

  async execute(createRechargeDto: CreateRechargeDto, userId: number) {
    try {
      const { fiatAmount, fiatCurrency, wallet, transactionType } = createRechargeDto;

      if (!FiatToCryptoRates[fiatCurrency]) throw new BadRequestException(`No existe tasa para la moneda ${fiatCurrency}`);

      const user = await this.userRepo.findById(userId);

      if (!user) throw new BadRequestException('Error al obtener el usuario que esta haciendo la recarga');

      const rate = FiatToCryptoRates[fiatCurrency][wallet];

      if (!rate) throw new BadRequestException(`No existe conversión de ${fiatCurrency} a ${wallet}`);
      const feePercentage = TransactionFees[transactionType];

      const feeAmount = fiatAmount * feePercentage;

      const netFiatAmount = fiatAmount - feeAmount;

      const cryptoAmount = netFiatAmount * rate;


      return await this.repo.createRecharge({
        user,
        wallet,
        fiatAmount,
        fiatCurrency,
        cryptoAmount,
        transactionType,
        fee: feePercentage
      });
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
