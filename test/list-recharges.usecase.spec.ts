import { Test, TestingModule } from '@nestjs/testing';
import { ListRechargesUseCase } from '../src/application/use-cases/recharge/list-recharges.usecase';

describe('ListRechargesUseCase', () => {
  let useCase: ListRechargesUseCase;
  let rechargeRepoMock: { findAll: jest.Mock };

  beforeEach(async () => {
    rechargeRepoMock = {
      findAll: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ListRechargesUseCase,
        {
          provide: 'IRechargeRepository',
          useValue: rechargeRepoMock,
        },
      ],
    }).compile();

    useCase = module.get<ListRechargesUseCase>(ListRechargesUseCase);
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should return all recharges successfully', async () => {
    const fakeRecharges = [
      { id: 1, fiatAmount: 100 },
      { id: 2, fiatAmount: 200 },
    ];

    rechargeRepoMock.findAll.mockResolvedValue(fakeRecharges);

    const result = await useCase.execute();

    expect(result).toBe(fakeRecharges);
    expect(rechargeRepoMock.findAll).toHaveBeenCalled();
  });

  it('should return an empty array if no recharges exist', async () => {
    rechargeRepoMock.findAll.mockResolvedValue([]);

    const result = await useCase.execute();

    expect(result).toEqual([]);
    expect(rechargeRepoMock.findAll).toHaveBeenCalled();
  });

  it('should throw an error if repository fails', async () => {
    rechargeRepoMock.findAll.mockRejectedValue(new Error('DB Error'));

    await expect(useCase.execute()).rejects.toThrow('DB Error');
    expect(rechargeRepoMock.findAll).toHaveBeenCalled();
  });
});
