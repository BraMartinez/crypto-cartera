import { IsEnum, IsNumber, IsPositive, IsInt } from 'class-validator';
import { FiatCurrency } from '../../domain/models/fiat-currency.enum';
import { Wallet } from '../../domain/models/wallet.enum';
import { TransactionType } from '../../domain/models/transaction-type.enum';

export class CreateRechargeDto {

  @IsPositive()
  @IsNumber()
  fiatAmount: number;

  @IsEnum(FiatCurrency)
  fiatCurrency: FiatCurrency;

  @IsEnum(TransactionType)
  transactionType: TransactionType;

  @IsEnum(Wallet)
  wallet: Wallet;
}
