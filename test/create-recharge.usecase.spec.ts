import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { FiatToCryptoRates } from 'src/domain/config/rates.config';
import { TransactionFees } from 'src/domain/config/fees.config';
import { CreateRechargeUseCase } from '../src/application/use-cases/recharge/create-recharge.usecase';
import { FiatCurrency } from 'src/domain/models/fiat-currency.enum';
import { Wallet } from 'src/domain/models/wallet.enum';
import { TransactionType } from 'src/domain/models/transaction-type.enum';

describe('CreateRechargeUseCase', () => {
    let useCase: CreateRechargeUseCase;
    let rechargeRepoMock: any;
    let userRepoMock: any;

    beforeEach(async () => {
        rechargeRepoMock = {
            createRecharge: jest.fn()
        };

        userRepoMock = {
            findById: jest.fn()
        };

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CreateRechargeUseCase,
                { provide: 'IRechargeRepository', useValue: rechargeRepoMock },
                { provide: 'IUserRepository', useValue: userRepoMock }
            ],
        }).compile();

        useCase = module.get<CreateRechargeUseCase>(CreateRechargeUseCase);
    });

    it('should be defined', () => {
        expect(useCase).toBeDefined();
    });

    it('should create a recharge successfully', async () => {

        const dto = {
            fiatAmount: 100,
            fiatCurrency: FiatCurrency.USD,
            wallet: Wallet.USDC,
            transactionType: TransactionType.BANK_TRANSFER
        };

        const fakeUser = { id: 1, name: 'Test' };

        userRepoMock.findById.mockResolvedValue(fakeUser);
        rechargeRepoMock.createRecharge.mockResolvedValue({ id: 10, ...dto });

        const rate = FiatToCryptoRates[FiatCurrency.USD][Wallet.USDC];
        const fee = TransactionFees[TransactionType.BANK_TRANSFER];
        const expectedCryptoAmount = (dto.fiatAmount - dto.fiatAmount * fee) * rate;

        const result = await useCase.execute(dto, 1);

        expect(result).toBeDefined();
        expect(rechargeRepoMock.createRecharge).toHaveBeenCalledWith(
            expect.objectContaining({
                user: fakeUser,
                fiatAmount: dto.fiatAmount,
                cryptoAmount: expectedCryptoAmount,
                fee: fee
            })
        );
    });

    it('should throw InternalServerErrorException when something unexpected happens', async () => {
        userRepoMock.findById.mockRejectedValue(new Error('DB error'));

        const dto = {
            fiatAmount: 100,
            fiatCurrency: FiatCurrency.USD,
            wallet: Wallet.USDC,
            transactionType: TransactionType.BANK_TRANSFER
        };

        await expect(useCase.execute(dto, 1)).rejects.toThrow(InternalServerErrorException);
    });
});
