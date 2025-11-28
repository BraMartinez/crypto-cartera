import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { RegisterUserUseCase } from '../src/application/use-cases/user/register-user.usecase';

describe('RegisterUserUseCase', () => {
  let useCase: RegisterUserUseCase;
  let userRepoMock: any;

  beforeEach(async () => {
    userRepoMock = {
      registerUser: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RegisterUserUseCase,
        { provide: 'IUserRepository', useValue: userRepoMock },
      ],
    }).compile();

    useCase = module.get(RegisterUserUseCase);
  });

  it('should register a new user successfully', async () => {
    const dto = {
      username: 'brayan',
      password: '123456'
    };

    const createdUser = { id: 1, username: dto.username };
    userRepoMock.registerUser.mockResolvedValue(createdUser);

    const result = await useCase.execute(dto);

    expect(result.status).toBe('success');
    expect(result.user).toEqual(createdUser);
    expect(userRepoMock.registerUser).toHaveBeenCalledWith(
      expect.objectContaining({
        username: dto.username,
        password: expect.any(String),
      })
    );
  });

  it('should throw error if user already exists', async () => {
    const dto = {
      username: 'brayan',
      password: '123456',
    };

    userRepoMock.registerUser.mockRejectedValue(new Error('exists'));

    await expect(useCase.execute(dto)).rejects.toThrow(BadRequestException);

    await expect(useCase.execute(dto)).rejects.toThrow(
      `El usuario ${dto.username} ya existe en nuestra base de datos, debe elegir otro.`
    );
  });
});
