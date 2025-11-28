import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginUseCase } from '../src/application/use-cases/user/login.usescase';

describe('LoginUseCase', () => {
  let useCase: LoginUseCase;
  let userRepoMock: any;
  let jwtMock: any;

  beforeEach(async () => {
    userRepoMock = {
      findByUserName: jest.fn(),
    };

    jwtMock = {
      sign: jest.fn().mockReturnValue('fake.jwt.token'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoginUseCase,
        { provide: 'IUserRepository', useValue: userRepoMock },
        { provide: JwtService, useValue: jwtMock },
      ],
    }).compile();

    useCase = module.get<LoginUseCase>(LoginUseCase);
  });

  it('should throw UnauthorizedException if user is not found', async () => {
    userRepoMock.findByUserName.mockResolvedValue(null);

    await expect(useCase.execute('john', '1234'))
      .rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException if password is wrong', async () => {
    const fakeUser = { id: 1, username: 'john', password: 'hashed1234' };

    userRepoMock.findByUserName.mockResolvedValue(fakeUser);

    await expect(useCase.execute('john', 'wrongpass'))
      .rejects.toThrow(UnauthorizedException);
  });
});
