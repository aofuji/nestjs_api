import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import {
  USERS_REPOSITORY,
  UsersRepository,
} from '../../domain/repositories/users.repository';
import { UserRole } from '../../domain/entities/user-role.enum';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let repository: jest.Mocked<UsersRepository>;

  beforeEach(async () => {
    repository = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
      updateRefreshToken: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: USERS_REPOSITORY,
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get(UsersService);
  });

  it('creates a user with normalized email and hashed password', async () => {
    repository.findByEmail.mockResolvedValue(null);
    repository.create.mockImplementation(
      (data) =>
        ({
          id: 'user-id',
          email: data.email,
          name: data.name,
          passwordHash: data.passwordHash,
          role: data.role ?? UserRole.USER,
          refreshTokenHash: null,
          toJSON: jest.fn(),
        }) as never,
    );

    const user = await service.create({
      email: 'ADA@EXAMPLE.COM ',
      name: ' Ada ',
      password: 'StrongP@ss123',
    });

    expect(repository.findByEmail.mock.calls).toContainEqual([
      'ada@example.com',
    ]);
    expect(repository.create.mock.calls[0]).toEqual([
      expect.objectContaining({
        email: 'ada@example.com',
        name: 'Ada',
      }),
    ]);
    expect(user.passwordHash).not.toBe('StrongP@ss123');
  });

  it('rejects duplicated emails', async () => {
    repository.findByEmail.mockResolvedValue({ id: 'existing-user' } as never);

    await expect(
      service.create({
        email: 'ada@example.com',
        name: 'Ada',
        password: 'StrongP@ss123',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});
