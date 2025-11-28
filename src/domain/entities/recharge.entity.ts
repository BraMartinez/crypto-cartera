import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Wallet } from '../models/wallet.enum';
import { FiatCurrency } from '../models/fiat-currency.enum';
import { TransactionType } from '../models/transaction-type.enum';
import { User } from './user.entity';


@Entity('recharges')
export class Recharge {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.recharges,{
    onDelete: 'CASCADE',
    nullable: false
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'enum', enum: Wallet })
  wallet: Wallet;

  @Column()
  fiatAmount: number;

  @Column({ type: 'enum', enum: FiatCurrency })
  fiatCurrency: FiatCurrency;

  @Column('float')
  cryptoAmount: number;

  @Column({ type: 'enum', enum: TransactionType })
  transactionType: TransactionType;

  @Column('float')
  fee: number;

  @CreateDateColumn()
  createdAt: Date;
}
