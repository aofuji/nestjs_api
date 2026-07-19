import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserEntity } from '../../domain/entities/user.entity';
import { UserRole } from '../../domain/entities/user-role.enum';
import {
  USERS_REPOSITORY,
  type UsersRepository,
} from '../../domain/repositories/users.repository';

export type CreateUserInput = {
  email: string;
  name: string;
  password: string;
  role?: UserRole;
};

@Injectable()
export class UsersService {
  private readonly passwordSaltRounds = 12;

  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: UsersRepository,
  ) {}

  async create(input: CreateUserInput): Promise<UserEntity> {
    const email = input.email.toLowerCase().trim();
    const existingUser = await this.usersRepository.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(
      input.password,
      this.passwordSaltRounds,
    );

    return this.usersRepository.create({
      email,
      name: input.name.trim(),
      passwordHash,
      role: input.role,
    });
  }

  async findAll(): Promise<UserEntity[]> {
    return this.usersRepository.findAll();
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findByEmail(email.toLowerCase().trim());
  }

  async findByIdOrFail(id: string): Promise<UserEntity> {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async updateRefreshToken(
    userId: string,
    refreshToken: string | null,
  ): Promise<void> {
    const refreshTokenHash = refreshToken
      ? await bcrypt.hash(refreshToken, this.passwordSaltRounds)
      : null;

    await this.usersRepository.updateRefreshToken(userId, refreshTokenHash);
  }
}
